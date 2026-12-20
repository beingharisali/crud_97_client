import React, { useEffect, useState } from "react";
import { Form, Button } from "react-bootstrap";
import { MdOutlineVisibility, MdOutlineVisibilityOff } from "react-icons/md";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate, useParams } from "react-router-dom";

function EditUser() {
  const [showPassword, setShowPassword] = useState(false);
  const [user, setUser] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });
  const navigate = useNavigate();
  const params = useParams();
  console.log(params.id);
  function changeHandler(e) {
    const name = e.target.name;
    const value = e.target.value;
    setUser({ ...user, [name]: value });
  }
  async function submitHandler(e) {
    e.preventDefault();
    await axios.patch(
      `https://crud-97-server.onrender.com/api/v1/users/${params.id}`,
      user,
    );
    toast.success("User has been updated successfully");
    setUser({
      firstName: "",
      lastName: "",
      email: "",
      password: "",
    });
    navigate("/");
  }
  async function getSingleUser() {
    const res = await axios.get(
      `https://crud-97-server.onrender.com/api/v1/users/${params.id}`,
    );
    console.log(res.data.user);
    setUser(res.data.user);
  }
  useEffect(() => {
    getSingleUser();
  }, []);
  return (
    <div className="w-25 mx-auto">
      <h1 className="text-center">Edit User</h1>
      <Form onSubmit={submitHandler}>
        <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
          <Form.Label>First name</Form.Label>
          <Form.Control
            type="text"
            placeholder="John"
            value={user.firstName}
            onChange={changeHandler}
            name="firstName"
          />
        </Form.Group>
        <Form.Group className="mb-3" controlId="exampleForm.ControlInput2">
          <Form.Label>Last name</Form.Label>
          <Form.Control
            type="text"
            placeholder="Doe"
            value={user.lastName}
            onChange={changeHandler}
            name="lastName"
          />
        </Form.Group>
        <Form.Group className="mb-3" controlId="exampleForm.ControlInput3">
          <Form.Label>Email address</Form.Label>
          <Form.Control
            type="email"
            placeholder="name@example.com"
            value={user.email}
            onChange={changeHandler}
            name="email"
          />
        </Form.Group>
        <Form.Group
          className="mb-3 relative"
          controlId="exampleForm.ControlInput4"
        >
          <Form.Label>Password</Form.Label>
          <Form.Control
            type={showPassword ? "password" : "text"}
            placeholder="*********"
            value={user.password}
            onChange={changeHandler}
            name="password"
          />
          <button
            type="button"
            className="absolute bottom-2 right-3"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? (
              <MdOutlineVisibility />
            ) : (
              <MdOutlineVisibilityOff />
            )}
          </button>
        </Form.Group>
        <Button type="submit" variant="success" className="w-100">
          Submit
        </Button>
      </Form>
    </div>
  );
}

export default EditUser;
