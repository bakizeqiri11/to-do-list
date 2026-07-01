import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { TodoState, Todo } from "../../types/todo";

const initialState: TodoState = {
  todos: [],
  filter: "all",
  searchQuery: "",
};

const todoListSlice = createSlice({
  name: "todoList",
  initialState,

  reducers: {
    // ➕ CREATE → idle
    addTodo: (
      state,
      action: PayloadAction<Omit<Todo, "id" | "createdAt" | "status">>
    ) => {
      const payload: Todo = {
        ...action.payload,
        id: crypto.randomUUID(),
        createdAt: Date.now(),
        status: "idle",
      };

      state.todos.unshift(payload);
    },

    // ✏️ EDIT → edited
    editTodo: (
      state,
      action: PayloadAction<{
        id: string;
        updates: Partial<Omit<Todo, "id" | "createdAt">>;
      }>
    ) => {
      const todo = state.todos.find((t) => t.id === action.payload.id);

      if (todo) {
        Object.assign(todo, action.payload.updates);
        todo.status = "edited"; // 🔥 AUTO
      }
    },

    // 🔁 CHANGE STATUS (dropdown)
    changeStatus: (
      state,
      action: PayloadAction<{ id: string; status: Todo["status"] }>
    ) => {
      const todo = state.todos.find((t) => t.id === action.payload.id);

      if (todo) {
        todo.status = action.payload.status;
      }
    },

    setFilter: (state, action: PayloadAction<TodoState["filter"]>) => {
      state.filter = action.payload;
    },

    setSearch: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
    },
  },
});

export const {
  addTodo,
  editTodo,
  changeStatus,
  setFilter,
  setSearch,
} = todoListSlice.actions;

export default todoListSlice.reducer;