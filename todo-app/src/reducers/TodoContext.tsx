import React, { createContext, useContext, useReducer } from 'react';
import type { TodoState, TodoAction } from '../types/todo';
import { todoReducer, initialState } from '../reducers/todoReducer';

interface TodoContextValue {
  state: TodoState;
  dispatch: React.Dispatch<TodoAction>;
}

const TodoContext = createContext<TodoContextValue | null>(null);

export function TodoProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(todoReducer, initialState);
  return <TodoContext.Provider value={{ state, dispatch }}>{children}</TodoContext.Provider>;
}

export function useTodo(): TodoContextValue {
  const ctx = useContext(TodoContext);
  if (!ctx) throw new Error('useTodo must be used within a TodoProvider');
  return ctx;
}
