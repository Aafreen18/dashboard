import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice";
import adminReducer from "./slices/adminSlice";
import executorReducer from "./slices/executorSlice";
import tableReducer from "./slices/tableSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    admin: adminReducer,
    executor: executorReducer,
    table: tableReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
