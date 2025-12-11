"use client";

import { Container, Typography, Paper } from "@mui/material";
import TodoForm from "@/components/todos/TodoForm";
import TodoList from "@/components/todos/TodoList";

export default function HomePage() {
  return (
    <Container maxWidth="sm" sx={{ mt: 5}}>
      <Paper sx={{ p: 4 }}>
        <Typography variant="h4" mb={3} textAlign="center">
          My Next Todo App
        </Typography>
        <TodoForm />
        <TodoList />
      </Paper>
    </Container>
  )
}