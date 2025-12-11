"use client";

import { useState } from "react";
import { TextField, Button, Box } from "@mui/material";
import { useTodoStore } from "@/store/todoStore";

const TodoForm = () => {
  const [text, setText] = useState("");
  const addTodo = useTodoStore((state) => state.addTodo);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    addTodo(text);
    setText("");
  };

  return (
    <Box component="form" onSubmit={handleSubmit} display="flex" gap={2} mb={2}>
      <TextField
        fullWidth
        label="New Todo"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <Button type="submit" variant="contained" color="primary">
        Add
      </Button>
    </Box>
  );
};

export default TodoForm;
