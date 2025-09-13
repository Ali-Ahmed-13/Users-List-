export type User = {
  id: number;
  name: string;
  email: string;
};
export type State = {
  UsersSlice: { users: User[] };
};
export type Add = {
  name: string;
  email: string;
};
