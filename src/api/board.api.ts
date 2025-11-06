import axios from "axios"
import { Board, BoardDTO } from "../types/Board";

const boardUrl = import.meta.env.VITE_API_BOARD_URL

export const boardApi = {
  fetchboard: async (id: string): Promise<Board> => {
    const response = await axios.get(`${boardUrl}/${id}`);
    return response.data;
  },

  saveBoard: async (id: string, board: BoardDTO): Promise<Board> => {
    const response = await axios.put(`${boardUrl}/${id}`, board);
    return response.data;
  },

  createBoard: async (): Promise<Board> => {
    const response = await axios.post(boardUrl);
    return response.data;
  },

  deleteBoard: async (id: string) => {
    const response = await axios.delete(`${boardUrl}/${id}`);
    return response.data;
  },
}
