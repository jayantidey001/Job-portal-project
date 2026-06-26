import {
 useState,
 useContext
}
from "react";

import {
 AuthContext
}
from "../context/AuthContext";

import {
 useNavigate
}
from "react-router-dom";

import api from "../service/api";

function Login() {

 const [email,
  setEmail] =
  useState("");

 const [password,
  setPassword] =
  useState("");

 const navigate =
  useNavigate();

 const { login } =
  useContext(
   AuthContext
  );

 const submit =
 async (e) => {

  e.preventDefault();

  try {

   const res =
    await api.post(
     "/auth/login",
     {
      email,
      password
     }
    );

   login(
    res.data
   );

   alert(
    "Login Successful"
   );

   navigate(
    "/dashboard"
   );

  } catch (err) {

   alert(
    "Login Failed"
   );

  }
 };

 return (

  <form
   onSubmit={submit}
  >

   <h1>Login</h1>

   <input
    type="email"
    placeholder="Email"
    value={email}
    onChange={(e)=>
      setEmail(
       e.target.value
      )
    }
   />

   <br /><br />

   <input
    type="password"
    placeholder="Password"
    value={password}
    onChange={(e)=>
      setPassword(
       e.target.value
      )
    }
   />

   <br /><br />

   <button>
    Login
   </button>

  </form>
 );
}

export default Login;