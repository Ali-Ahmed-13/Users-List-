import { configureStore } from "@reduxjs/toolkit";
import Users from "./Slices/Users";

const store = configureStore({
  reducer: {
    UsersSlice: Users,
  },
});

export default store;
