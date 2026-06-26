import {
 useContext
}
from "react";

import {
 AuthContext
}
from "../context/AuthContext";

function Dashboard() {

 const { user } =
  useContext(
   AuthContext
  );

 return (
  <div>

   <h1>
    Dashboard
   </h1>

   <h3>
    Welcome
   </h3>

   <pre>
    {
     JSON.stringify(
      user,
      null,
      2
     )
    }
   </pre>

  </div>
 );
}

export default Dashboard;