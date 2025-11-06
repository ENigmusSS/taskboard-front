import React, { useState } from "react";
import { Task } from "../../types/Task";
import {
  Card,
  CardContent,
  CardActions,
  Typography,
  IconButton,
  TextField,
} from "@mui/material";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import EditNoteRoundedIcon from "@mui/icons-material/EditNoteRounded";
import DeleteSweepRoundedIcon from "@mui/icons-material/DeleteSweepRounded";
import { columnType } from "../../types/Board";

interface Props {
  task: Task;
  id: string;
  status: columnType;
  editTask: (editedTask: Task) => void;
  deleteTask: (id: string) => void;
}

export const TaskCard: React.FC<Props> = ({
  task: { id, title, desc },
  status,
  editTask,
  deleteTask,
}) => {
  const [isEditMode, setEditMode] = useState(!title);

  const [editedTitle, setEditedTitle] = useState(title);
  const [editedDesc, setEditedDesc] = useState(desc);

  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id, disabled: isEditMode });
  const dragStyle = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <Card ref={setNodeRef} style={dragStyle} {...attributes} {...listeners} sx={{zIndex: '999', opacity: '0.8'}}>
      <CardContent sx={{ display: "flex", flexDirection: "column", gap: 1}}>
        {isEditMode ? (
          <TextField
            id={`${id}_title_input`}
            variant="outlined"
            size="small"
            value={editedTitle}
            onChange={event => setEditedTitle(event.target.value)}
            placeholder="Enter title"
            fullWidth
          />
        ) : (
          <Typography variant="h6" sx={{ fontWeight: "bold" }}>
            {title}
          </Typography>
        )}

        {isEditMode ? (
          <TextField
            id={`${id}_desc_input`}
            multiline
            rows={3}
            value={editedDesc}
            variant="outlined"
            size="small"
            onChange={event => setEditedDesc(event.target.value)}
            placeholder="Enter description"
            fullWidth
          />
        ) : (
          <Typography variant="body2">{desc}</Typography>
        )}
      </CardContent>
      <CardActions>
        {isEditMode ? (
          <IconButton
            onClick={() => {
              editTask({ id, title: editedTitle, desc: editedDesc });
              setEditMode(false);
            }}
          >
            <EditNoteRoundedIcon color="success" />
          </IconButton>
        ) : (
          <>
            <IconButton
              onClick={event => {
                event.stopPropagation();
                setEditMode(true);
              }}
            >
              <EditNoteRoundedIcon color="warning" />
            </IconButton>
            <IconButton
              onClick={event => {
                event.stopPropagation();
                deleteTask(id);
              }}
            >
              <DeleteSweepRoundedIcon color="error" />
            </IconButton>
          </>
        )}
      </CardActions>
    </Card>
  );
};
