import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

function Profile() {
  const { user } = useContext(AuthContext);

  return (
    <div style={{ padding: "30px" }}>
      <h2>My Profile</h2>

      <hr />

      <p><strong>Name:</strong> {user?.name}</p>

      <p><strong>Email:</strong> {user?.email}</p>

      <p><strong>Role:</strong> {user?.role}</p>
    </div>
  );
}

export default Profile;