import { useState } from "react";

import api from "../service/api";

function Register() {

 const [name, setName] =
  useState("");

 const [email, setEmail] =
  useState("");

 const [password,
  setPassword] =
  useState("");

 const submit =
 async (e) => {

  e.preventDefault();

  try {

   const res =
    await api.post(
     "/auth/register",
     {
      name,
      email,
      password
     }
    );

   alert(
    res.data.message ||
    "Registration Successful"
   );

  } catch (err) {

   alert("Registration Failed");

   console.log(err);

  }
 };

 return (

  <form
   onSubmit={submit}
  >

   <h1>Register</h1>

   <input
    type="text"
    placeholder="Name"
    value={name}
    onChange={(e)=>
     setName(
      e.target.value
     )
    }
   />

   <br /><br />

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
    Register
   </button>

  </form>
 );
}

export default Register;