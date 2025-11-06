import React, { useCallback } from "react";
import {
  closestCenter,
  DndContext,
  KeyboardSensor,
  MouseSensor,
  TouchSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import useBoardStore from "../../store/useBoardStore";
import { Box, Stack, Typography } from "@mui/material";
import { Column } from "../Column";
import { sortableKeyboardCoordinates, arrayMove } from "@dnd-kit/sortable";

export const BoardField = () => {
  const boardID = useBoardStore(store => store._id);
  const sensors = useSensors(
    useSensor(MouseSensor, {
      activationConstraint: {
        distance: 10,
      },
    }),
    useSensor(TouchSensor, {
      activationConstraint: {
        delay: 250,
        tolerance: 5,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = useCallback((event: any) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const state = useBoardStore.getState();
    const columns = ["todo", "inprogress", "done"] as const;
    let sourceColumn: (typeof columns)[number] | null = null;
    for (const column of columns) {
      if (state[column].some(t => t.id === active.id)) {
        sourceColumn = column;
        break;
      }
    }
    if (!sourceColumn) return;

    const overIsColumn = columns.includes(over.id as any);
    if (overIsColumn) {
      const targetColumn = over.id as (typeof columns)[number];
      if (targetColumn === sourceColumn) return;
      const sourceTasks = [...state[sourceColumn]];
      const activeIndex = sourceTasks.findIndex(t => t.id === active.id);
      if (activeIndex === -1) return;
      const [moved] = sourceTasks.splice(activeIndex, 1);
      const targetTasks = [...state[targetColumn], moved];
      state.setColumnContent(sourceColumn, sourceTasks);
      state.setColumnContent(targetColumn, targetTasks);
      return;
    }

    let targetColumn: (typeof columns)[number] | null = null;
    for (const column of columns) {
      if (state[column].some(t => t.id === over.id)) {
        targetColumn = column;
        break;
      }
    }
    if (!targetColumn) return;

    if (sourceColumn === targetColumn) {
      const items = [...state[sourceColumn]];
      const oldIndex = items.findIndex(t => t.id === active.id);
      const newIndex = items.findIndex(t => t.id === over.id);
      if (oldIndex !== -1 && newIndex !== -1 && oldIndex !== newIndex) {
        const next = arrayMove(items, oldIndex, newIndex);
        state.setColumnContent(sourceColumn, next);
      }
      return;
    } else {
      const sourceTasks = [...state[sourceColumn]];
      const targetTasks = [...state[targetColumn]];
      const activeIndex = sourceTasks.findIndex(t => t.id === active.id);
      const overIndex = targetTasks.findIndex(t => t.id === over.id);
      if (activeIndex === -1 || overIndex === -1) return;
      const [moved] = sourceTasks.splice(activeIndex, 1);
      targetTasks.splice(overIndex, 0, moved);
      state.setColumnContent(sourceColumn, sourceTasks);
      state.setColumnContent(targetColumn, targetTasks);
      return;
    }
  }, []);

  const handleDragOver = useCallback((event: any) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const state = useBoardStore.getState();
    const columns = ["todo", "inprogress", "done"] as const;

    let sourceColumn: (typeof columns)[number] | null = null;
    for (const column of columns) {
      if (state[column].some(t => t.id === active.id)) {
        sourceColumn = column;
        break;
      }
    }
    if (!sourceColumn) return;

    const overIsColumn = columns.includes(over.id as any);
    if (overIsColumn) {
      const targetColumn = over.id as (typeof columns)[number];

      if (targetColumn === sourceColumn) return;
      const sourceTasks = [...state[sourceColumn]];
      const activeIndex = sourceTasks.findIndex(t => t.id === active.id);
      if (activeIndex === -1) return;
      const [moved] = sourceTasks.splice(activeIndex, 1);
      const targetTasks = [...state[targetColumn], moved];
      state.setColumnContent(sourceColumn, sourceTasks);
      state.setColumnContent(targetColumn, targetTasks);
      return;
    }

    let targetColumn: (typeof columns)[number] | null = null;
    for (const column of columns) {
      if (state[column].some(t => t.id === over.id)) {
        targetColumn = column;
        break;
      }
    }
    if (!targetColumn) return;

    if (sourceColumn === targetColumn) {
      const items = [...state[sourceColumn]];
      const oldIndex = items.findIndex(t => t.id === active.id);
      const newIndex = items.findIndex(t => t.id === over.id);
      if (oldIndex !== -1 && newIndex !== -1 && oldIndex !== newIndex) {
        const next = arrayMove(items, oldIndex, newIndex);
        state.setColumnContent(sourceColumn, next);
      }
      return;
    } else {
      const sourceTasks = [...state[sourceColumn]];
      const targetTasks = [...state[targetColumn]];
      const activeIndex = sourceTasks.findIndex(t => t.id === active.id);
      const overIndex = targetTasks.findIndex(t => t.id === over.id);
      if (activeIndex === -1 || overIndex === -1) return;
      const [moved] = sourceTasks.splice(activeIndex, 1);
      targetTasks.splice(overIndex, 0, moved);
      state.setColumnContent(sourceColumn, sourceTasks);
      state.setColumnContent(targetColumn, targetTasks);
      return;
    }
  }, []);

  return (
    <Box
      sx={{
        width: "100vw",
        top: '10vh',
        height: "auto",
        display: "flex",
        flexDirection: "column",
        alignContent: "center",
      }}
    >
      <Typography variant="h3" sx={{ textAlign: "center" }}>
        Де та купа справ, де я ще не валявся?
      </Typography>
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
        onDragOver={handleDragOver}
      >
        <Stack
          spacing={4}
          sx={{
            flexDirection: { xs: "column", md: "row" },
            width: "100vw",
            height: {xs: '200vh', md: "75vh"},
            justifyContent: { xs: "flex-start", md: "space-around" },
            alignItems: { xs: "stretch", md: "center" },
            backgroundImage: "url('/horse.jpg')",
            backgroundSize: "contain",
            backgroundRepeat: "no-repeat",
            backgroundPosition: "center",
          }}
        >
          <Column type="todo" title="To DO" color="red" />
          <Column type="inprogress" title="In Progress" color="blue" />
          <Column type="done" title="Done" color="lime" />
        </Stack>
      </DndContext>
    </Box>
  );
};
