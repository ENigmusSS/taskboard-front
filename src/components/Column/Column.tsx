import React from "react";
import { SortableContext } from "@dnd-kit/sortable";
import useBoardStore from "../../store/useBoardStore";
import {
  Card,
  CardActions,
  CardContent,
  CardHeader,
  IconButton,
  Stack,
  Typography,
} from "@mui/material";
import NoteAddIcon from "@mui/icons-material/NoteAdd";
import { TaskCard } from "../TaskCard";
import { columnType } from "../../types/Board";
import { Task } from "../../types/Task";
import { useDroppable } from "@dnd-kit/core";

interface Props {
  type: columnType;
  title: string;
  color: string;
}

export const Column: React.FC<Props> = ({ type, title, color }) => {
  const tasks = useBoardStore(store => store[type]);
  const setColumnContent = useBoardStore(store => store.setColumnContent);
  const { setNodeRef } = useDroppable({ id: type });
  const deleteTask = (id: string) =>
    setColumnContent(
      type,
      tasks.filter(task => task.id !== id)
    );
  const editTask = (editedTask: Task) => {
    const index = tasks.findIndex(task => task.id === editedTask.id);
    const editedTasks = [...tasks];
    editedTasks[index] = editedTask;
    setColumnContent(type, editedTasks);
  };
  const createTask = () => {
    const newId = crypto.randomUUID();
    setColumnContent(type, [...tasks, { id: newId, title: "", desc: "" }]);
  };
  return (
    <Card
      variant="outlined"
      sx={{
        width: {xs: '100%', md: "30vw"},
        height: "100%",
        minWidth: "15rem",
        borderRadius: "25px",
        borderWidth: "5px",
        borderColor: color,
        backgroundColor: "transparent",
        overflowY: "auto",
        scrollbarColor: color,
      }}
    >
      <CardContent ref={setNodeRef}>
        <Typography variant="h4" color={color}>
          {title}
        </Typography>
        <SortableContext items={tasks.map(task => task.id)} id={type}>
          <Stack direction="column" sx={{ minHeight: "5rem" }}>
            {tasks.map(task => {
              return (
                <TaskCard
                  task={task}
                  key={task.id}
                  id={task.id}
                  status={type}
                  deleteTask={deleteTask}
                  editTask={editTask}
                />
              );
            })}
          </Stack>
        </SortableContext>
      </CardContent>
      <CardActions>
        <IconButton onClick={createTask}>
          <NoteAddIcon color="success" />
        </IconButton>
      </CardActions>
    </Card>
  );
};
