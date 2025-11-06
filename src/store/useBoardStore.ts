import { create } from "zustand";
import { Board, BoardDTO, columnType } from "../types/Board";
import { createJSONStorage, devtools, persist } from "zustand/middleware";
import { Task } from "../types/Task";
import { boardApi } from "../api/board.api";


export interface boardStore {
  _id: string;
  isLoading: boolean;
  isError: boolean;
  hasUnsavedChanges: boolean;
  __v: number;
  todo: Task[];
  inprogress: Task[];
  done: Task[];
  setColumnContent: (column: columnType, tasks: Task[]) => void;
  createBoard: () => Promise<void>;
  fetchBoard: (id: string) => Promise<void>;
  saveBoard: () => Promise<void>;
  deleteBoard: () => Promise<void>;
}

function extractBoardDTO(boardStore: boardStore): BoardDTO {
  return {
    todo: boardStore.todo,
    inprogress: boardStore.inprogress,
    done: boardStore.done,
  };
}

export const useBoardStore = create<boardStore>()(
  devtools(
    persist(
      (set, get) => ({
        _id: "",
        isLoading: false,
        isError: false,
        hasUnsavedChanges: false,
        __v: 0,
        todo: [],
        inprogress: [],
        done: [],
        createBoard: async () => {
          set({
            _id: "",
            isLoading: true,
            isError: false,
            hasUnsavedChanges: false,
          });
          try {
            const data = await boardApi.createBoard();
            set({ ...data, isLoading: false });
          } catch (err) {
            set({ isLoading: false, isError: true });
          }
        },
        fetchBoard: async id => {
          set({
            _id: id,
            isLoading: true,
            isError: false,
            hasUnsavedChanges: false,
          });
          try {
            const data = await boardApi.fetchboard(id);
            set({
              ...data,
              isLoading: false,
            });
          } catch (err) {
            set({ isLoading: false, isError: true });
          }
        },
        saveBoard: async () => {
          const currState = get();
          try {
            const data = await boardApi.saveBoard(
              currState._id,
              extractBoardDTO(get())
            );
            set({
              ...data,
              isLoading: false,
              isError: false,
              hasUnsavedChanges: false,
            });
          } catch (err) {}
        },
        deleteBoard: async () => {
          set({ isLoading: true });
          try {
            await boardApi.deleteBoard(get()._id);
            set({
              _id: "",
              isLoading: false,
              isError: false,
              hasUnsavedChanges: false,
              todo: [],
              inprogress: [],
              done: []
            });
          } catch (err) {
            set({ isLoading: false, isError: true });
          }
        },
        setColumnContent: (column: columnType, tasks: Task[]) => {
          set(state => {
            const newState = { ...state };
            newState[column] = tasks;
            newState.hasUnsavedChanges = true;
            return newState;
          })
        }
      }),
      {
        name: "board",
        storage: createJSONStorage(() => sessionStorage),
        version: 1,
      }
    ),
    { store: "board" }
  )
);

export default useBoardStore;
