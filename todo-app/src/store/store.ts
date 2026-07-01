import { configureStore } from "@reduxjs/toolkit";
import { useDispatch } from "react-redux";
import todoListReducer from "./reducers/todoSlice";

const store = configureStore({
  reducer: {
    todo: todoListReducer,
  },
});

export type AppDispatch = typeof store.dispatch;

export const useAppDispatch = () => useDispatch<AppDispatch>();

export default store;