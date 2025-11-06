Taskboard v1.0
Minimalistic kanban-like taskboard with drag-n-drop feature
Vite, React, MUI for UI, @dnd-kit for grag-n-drop, Zustand for state management, Axios for api fetching.
!RACE CONDITION WARNING!: last one applyed. Board state is saved as-a-whole, save and load operations performed on-demand, not automatically, and changes based on obsolete data will rewrite earlyer changes made by enother user of the same board. Good for personal use
env:
VITE_API_BOARD_URL - backend url
