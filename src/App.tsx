import { useEffect, useState } from "react";
import axios from "axios";
import { api } from "./Api/api";
import { Form } from "./Form";
import { Table } from "./Table";
import { useDispatch } from "react-redux";
import { SetUsers } from "./Store/Slices/Users";
const App = () => {
  const dispatch = useDispatch();

  const [loading, setLoading] = useState<boolean>(false);

  //; UseEffects
  useEffect(() => {
    setLoading(true);
    axios
      .get(`${api}/users`)
      .then((res) => {
        dispatch(SetUsers(res.data));
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  }, [dispatch]);

  return (
    <div className="w-lvw h-lvh bg-blue-950 flex flex-col items-center justify-evenly">
      <div className="text-center w-full md:w-1/2 mx-auto">
        <h1 className="text-3xl text-white my-3">Users</h1>
        <table className="border border-black p-5 bg-emerald-100 w-full rounded-xl">
          <thead>
            <tr>
              <th className="border px-4 py-2">Name</th>
              <th className="border px-4 py-2">Email</th>
              <th className="border px-4 py-2">Action</th>
            </tr>
          </thead>
          <tbody>
            <Table loading={loading} />
          </tbody>
        </table>
      </div>
      <Form />
    </div>
  );
};

export default App;
