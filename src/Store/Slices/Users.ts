import { createSlice } from "@reduxjs/toolkit";
const initialState = { users: [] };

const Users = createSlice({
  name: "UsersSlice",
  initialState,
  reducers: {
    SetUsers: (state, action) => {
      state.users = action.payload;
    },
  },
});
export default Users.reducer;
export const { SetUsers } = Users.actions;
