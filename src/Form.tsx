import axios from "axios";
import React, { useState } from "react";
import { api } from "./Api/api";
import { useSelector, useDispatch } from "react-redux";
import { SetUsers } from "./Store/Slices/Users";
import type { Add, State } from "./types";

export const Form = () => {
  const { users } = useSelector((state: State) => state.UsersSlice);
  const dispatch = useDispatch();

  const [add, setAdd] = useState<Add>({
    name: "",
    email: "",
  });

  const [error, setErr] = useState<string>("");

  //. Handle Change
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    setAdd({ ...add, [e.target.name]: e.target.value });
  };

  //`` Add User
  const addUser = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    axios
      .post(`${api}/users`, add)
      .then((res) => {
        dispatch(SetUsers([...users, res.data]));
      })
      .catch((err) => setErr(err.response.data.error));
  };
  const classes: string =
    "border-2 border-balck  mt-5 p-2 w-full  md:w-1/2  mx-auto rounded-xl focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500 shadow-cyan-400 focus:scale-105 transition duration-200";
  return (
    <form
      className="p-5 bg-emerald-100 flex flex-col items-center justify-evenly w-full md:w-1/2  mx-auto rounded-xl"
      onSubmit={(e) => {
        addUser(e);
        setAdd({
          name: "",
          email: "",
        });
        setErr("");
      }}
    >
      <label htmlFor="name">Name : </label>
      <input
        id="name"
        type="text"
        name="name"
        value={add.name}
        onChange={(e) => handleChange(e)}
        className={classes}
        min={2}
        required
      />
      <label htmlFor="email" className="mt-5">
        Email :
      </label>
      <input
        id="email"
        type="text"
        name="email"
        value={add.email}
        onChange={(e) => handleChange(e)}
        className={classes}
        pattern="^[^\s@]+@[^\s@]+\.[^\s@]+$"
        required
      />
      <button
        type="submit"
        disabled={
          add.name.trim() === "" || add.email.trim() === "" || error !== ""
        }
        className={`px-3 py-1 m-4 rounded-lg w-24 transition duration-200 
    ${
      add.name.trim() === "" || add.email.trim() === "" || error !== ""
        ? "bg-gray-400 cursor-not-allowed"
        : "bg-emerald-800 text-white hover:scale-110 cursor-pointer"
    }`}
      >
        Add User
      </button>

      {error !== "" && <div className="text-red-700 fw-bold ">{error}</div>}
    </form>
  );
};
