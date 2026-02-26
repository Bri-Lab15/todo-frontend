import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { todosApi } from "../api/todos";

const TODOS_KEY = "todos";

// Get all todos
export const useTodos = () => {
  return useQuery({
    queryKey: [TODOS_KEY],
    queryFn: async () => {
      const response = await todosApi.getAll();
      return response.data;
    },
  });
};

// Create todo
export const useCreateTodo = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (newTodo) => todosApi.create(newTodo),
    onSuccess: () => {
      // Invalidate and refetch todos list
      queryClient.invalidateQueries({ queryKey: [TODOS_KEY] });
    },
  });
};

// Update todo
export const useUpdateTodo = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }) => todosApi.update(id, data),
    onSuccess: (_, variables) => {
      // Invalidate specific todo and list
      queryClient.invalidateQueries({ queryKey: [TODOS_KEY] });
      queryClient.invalidateQueries({ queryKey: [TODOS_KEY, variables.id] });
    },
  });
};

// Delete todo
export const useDeleteTodo = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id) => todosApi.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [TODOS_KEY] });
    },
  });
};
