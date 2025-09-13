import axios from "axios";
import { PenSquare, Trash } from "lucide-react";
import { useState } from "react";
import { api } from "./Api/api";
import { useSelector, useDispatch } from "react-redux";
import { SetUsers } from "./Store/Slices/Users";
import type { State } from "./types";

export type Props = {
  loading: boolean;
};

export const Table = ({ loading }: Props) => {
  const { users } = useSelector((state: State) => state.UsersSlice);
  const dispatch = useDispatch();

  //`` States
  const [updatedUser, setUpdatedUser] = useState({
    name: "",
    email: "",
  });
  const [editedUser, setEditedUser] = useState<number>(-1);

  /// Delete User
  const deleteUser = (id: number): void => {
    axios
      .delete(`${api}/users/${id}`)
      .then(() => {
        dispatch(SetUsers(users.filter((u) => u.id !== id)));
      })
      .catch((err) => console.log(err.response));
  };
  //; Update User
  const updateUser = (id: number): void => {
    axios
      .put(`${api}/users/${id}`, updatedUser)
      .then(() =>
        dispatch(
          SetUsers(
            users.map((u) => (u.id === id ? { ...u, ...updatedUser } : u))
          )
        )
      )
      .catch((err) => console.log(err.response));
  };
  /// Get Update User
  const getUpdateUser = (id: number): void => {
    setEditedUser(id);
    axios
      .get(`${api}/users/${id}`)
      .then((res) => {
        console.log(res.data);
        setUpdatedUser(res.data);
      })

      .catch((err) => console.log(err.response));
  };
  //`` Handle Change
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    setUpdatedUser({ ...updatedUser, [e.target.name]: e.target.value });
  };

  return loading ? (
    <tr>
      <td colSpan={3} className="text-center text-3xl py-4">
        Loading...................
      </td>
    </tr>
  ) : users.length === 0 ? (
    <tr>
      <td colSpan={3} className="text-center text-3xl py-4">
        No Users Found
      </td>
    </tr>
  ) : (
    users.map((u) => (
      <tr key={u.id}>
        <td className="border px-4 py-2 text-center">
          {u.id === editedUser ? (
            <input
              type="text"
              name="name"
              value={updatedUser.name}
              onChange={(e) => handleChange(e)}
              className="border-2 border-balck p-2  w-full  mx-auto rounded-xl focus:outline-none
                                    focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500 shadow-cyan-400"
              required
            />
          ) : (
            u.name
          )}
        </td>
        <td className="border px-4 py-2 text-center">
          {u.id === editedUser ? (
            <input
              type="text"
              name="email"
              value={updatedUser.email}
              onChange={(e) => handleChange(e)}
              className="border-2 border-balck p-2  w-full  mx-auto rounded-xl focus:outline-none
                                    focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500 shadow-cyan-400"
              required
            />
          ) : (
            u.email
          )}
        </td>
        <td>
          {u.id === editedUser ? (
            <div className=" py-2 text-center flex items-center justify-evenly w-full ">
              <button
                className="bg-green-400 text-black cursor-pointer w-3/4 mx-auto rounded-full hover:bg-green-500 hover:scale-105 transition duration-200"
                onClick={() => {
                  updateUser(u.id);
                  setEditedUser(-1);
                }}
              >
                OK
              </button>
            </div>
          ) : (
            <div className="border-t py-2 text-center flex items-center justify-evenly w-full ">
              <Trash
                className="text-red-700 cursor-pointer mx-auto w-1/4"
                onClick={() => deleteUser(u.id)}
              />
              <PenSquare
                className="text-blue-300 cursor-pointer mx-auto w-1/4"
                onClick={() => {
                  getUpdateUser(u.id);
                }}
              />
            </div>
          )}
        </td>
      </tr>
    ))
  );
};
