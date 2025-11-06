import { AppBar, Button, TextField, Toolbar, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import useBoardStore from "../../store/useBoardStore";

export const Header: React.FC = () => {
  const createBoard = useBoardStore(state => state.createBoard);
  const deleteBoard = useBoardStore(state => state.deleteBoard)
  const fetchBoard = useBoardStore(state => state.fetchBoard);
  const saveBoard = useBoardStore(state => state.saveBoard);
  const currBoardId = useBoardStore(state => state._id);
  const isError = useBoardStore(state => state.isError);
  const isLoading = useBoardStore(state => state.isLoading);
  const hasUnsavedChanges = useBoardStore(state => state.hasUnsavedChanges);
  const [searchId, setSearchId] = useState<string>(currBoardId);

  useEffect(() => {
    setSearchId(currBoardId);
  }, [currBoardId]);
  return (
    <AppBar position='static' sx={{height: '10vh'}}>
      <Toolbar variant="regular" sx={{ justifyContent: 'space-between' }}>
        <Button
          variant="contained"
          color="error"
          onClick={() => deleteBoard()}
          size='large'
        >
          <Typography variant="button">Delete board</Typography>
        </Button>
        <Button
          variant="contained"
          color="success"
          onClick={() => createBoard()}
          size='large'
        >
          <Typography variant="button">Create board</Typography>
        </Button>
        <TextField
          variant="outlined"
          error={isError}
          helperText="Keep this ID to access the board"
          value={searchId}
          onChange={event => setSearchId(event.target.value)}
          sx={{width: '50%'}}
        />
        <Button variant="contained" size='large' onClick={() => fetchBoard(searchId)}>
          <Typography variant="button">Load board</Typography>
        </Button>
        <Button
          variant="contained"
          color="success"
          onClick={() => saveBoard()}
          size='large'
          disabled={!hasUnsavedChanges}
        >
          <Typography variant="button">Save board</Typography>
        </Button>
      </Toolbar>
    </AppBar>
  );
};
