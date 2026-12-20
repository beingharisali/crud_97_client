import React, { useEffect, useState } from "react";
import axios from "axios";
import { Card, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

function Users() {
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();
  async function fetchUsers() {
    // const res = await fetch("http://localhost:8000/api/v1/users");
    // const data = await res.json();
    // console.log(data.users);
    const data = await axios.get(
      "https://crud-97-server.onrender.com/api/v1/users",
    );
    console.log(data.data.users);
    setUsers(data.data.users);
  }
  useEffect(() => {
    fetchUsers();
  }, []);
  async function deleteUser(id) {
    const res = await axios.delete(
      `https://crud-97-server.onrender.com/api/v1/users/${id}`,
    );
    const singleUser = users.filter((mereUser) => mereUser._id !== id);
    setUsers(singleUser);
    toast.success("User deleted successfully");
  }
  return (
    <div>
      <div className="users-header flex justify-between my-4 items-center w-[95%] mx-auto">
        <h1 className="">Users Data</h1>
        <Button variant="secondary" onClick={() => navigate("/create")}>
          Create
        </Button>
      </div>
      <div className="users flex flex-wrap w-[95%] mx-auto gap-2">
        {users.map((mereUser) => {
          return (
            <Card style={{ width: "18rem" }}>
              <Card.Body>
                <Card.Title>{mereUser.firstName}</Card.Title>
                <Card.Text>{mereUser.lastName}</Card.Text>
                <Card.Text>{mereUser.email}</Card.Text>
                <div className="flex justify-between">
                  <Button
                    variant="primary"
                    onClick={() => navigate(`/edit/${mereUser._id}`)}
                  >
                    Edit
                  </Button>
                  <Button
                    variant="danger"
                    onClick={() => deleteUser(mereUser._id)}
                  >
                    Delete
                  </Button>
                </div>
              </Card.Body>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

export default Users;
