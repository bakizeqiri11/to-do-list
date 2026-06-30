import type { TodoState, TodoAction, Todo } from '../types/todo';

const generateId = () => `todo_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;

const STORAGE_KEY = 'react_todo_app_state';

export const loadState = (): Partial<TodoState> => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
};

export const saveState = (state: TodoState) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore
  }
};

export const initialState: TodoState = {
  todos: [],
  filter: 'all',
  searchQuery: '',
  ...loadState(),
};

export function todoReducer(state: TodoState, action: TodoAction): TodoState {
  let newState: TodoState;

  switch (action.type) {
    case 'ADD_TODO': {
      const newTodo: Todo = {
        ...action.payload,
        id: generateId(),
        createdAt: Date.now(),
      };
      newState = { ...state, todos: [newTodo, ...state.todos] };
      break;
    }
    case 'TOGGLE_TODO':
      newState = {
        ...state,
        todos: state.todos.map((t) =>
          t.id === action.payload ? { ...t, completed: !t.completed } : t
        ),
      };
      break;
    case 'DELETE_TODO':
      newState = { ...state, todos: state.todos.filter((t) => t.id !== action.payload) };
      break;
    case 'EDIT_TODO':
      newState = {
        ...state,
        todos: state.todos.map((t) =>
          t.id === action.payload.id ? { ...t, ...action.payload.updates } : t
        ),
      };
      break;
    case 'SET_FILTER':
      newState = { ...state, filter: action.payload };
      break;
    case 'SET_SEARCH':
      newState = { ...state, searchQuery: action.payload };
      break;
    case 'CLEAR_COMPLETED':
      newState = { ...state, todos: state.todos.filter((t) => !t.completed) };
      break;
    default:
      return state;
  }

  saveState(newState);
  return newState;
}

export const selectFilteredTodos = (state: TodoState) => {
  let todos = state.todos;

  if (state.filter === 'active') todos = todos.filter((t) => !t.completed);
  if (state.filter === 'completed') todos = todos.filter((t) => t.completed);

  if (state.searchQuery.trim()) {
    const q = state.searchQuery.toLowerCase();
    todos = todos.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        (t.description ?? '').toLowerCase().includes(q)
    );
  }

  return todos;
};
