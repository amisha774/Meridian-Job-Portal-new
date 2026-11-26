import { configureStore } from "@reduxjs/toolkit";
import { useDispatch, useSelector } from "react-redux";
import authReducer from "./authSlice";
import notificationReducer from "./notificationSlice";
import themeReducer from "./themeSlice";
const store = configureStore({
  reducer: {
    auth: authReducer,
    notifications: notificationReducer,
    theme: themeReducer
  }
});
const useAppDispatch = () => useDispatch();
const useAppSelector = useSelector;
export {
  store,
  useAppDispatch,
  useAppSelector
};
