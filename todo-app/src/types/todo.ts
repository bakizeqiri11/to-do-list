export type FilterStatus = 'all' | 'active' | 'completed';

export interface Todo {
  id: string;
  title: string;
  description?: string;
  completed?: boolean;
  createdAt?: number;
  dueDate?: string;
}

export interface TodoState {
  todos: Todo[];
  filter: FilterStatus;
  searchQuery: string;
}

export type TodoAction =
  | { type: 'ADD_TODO'; payload: Omit<Todo, 'id' | 'createdAt'> }
  | { type: 'TOGGLE_TODO'; payload: string }
  | { type: 'DELETE_TODO'; payload: string }
  | {
      type: 'EDIT_TODO';
      payload: {
        id: string;
        updates: Partial<Omit<Todo, 'id' | 'createdAt'>>;
      };
    }
  | { type: 'SET_FILTER'; payload: FilterStatus }
  | { type: 'SET_SEARCH'; payload: string }
  | { type: 'CLEAR_COMPLETED' };