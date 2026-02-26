import api from "./axiosConfig";

export const todosApi = {
  // Get all tasks (using /tasks since that's what Rails has)
  getAll: () => api.get("/tasks"),

  // Get single task
  getById: (id) => api.get(`/tasks/${id}`),

  // Create task
  create: (data) => api.post("/tasks", { task: data }), // Note: { task: } not { todo: }

  // Update task
  update: (id, data) => api.put(`/tasks/${id}`, { task: data }),

  // Delete task
  delete: (id) => api.delete(`/tasks/${id}`),
};
