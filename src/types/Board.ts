import { Task } from "./Task";

export class BoardDTO {
  todo: Task[];
  inprogress: Task[];
  done: Task[];
}

export class Board extends BoardDTO{
  _id: string;
  __v: number;
}

export type columnType = 'todo' | 'inprogress' | 'done';
