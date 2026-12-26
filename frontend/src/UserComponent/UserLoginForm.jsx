
import { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom";
import "./UserForm.css";

const UserLoginForm = () => {
  const navigate = useNavigate();
  const [saving, setSaving] = useState(false);
  const [loginRequest, setLoginRequest] = useState({
    emailId: "",
    password: "",
    role: "",
  });

  const handleUserInput = (e) => {
    setLoginRequest({ ...loginRequest, [e.target.name]: e.target.value });
  };

  const loginAction = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const result = await fetch(
        "https://hospitality-management-6gzz.onrender.com/api/user/login",
        {
          method: "POST",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
          },
          body: JSON.stringify(loginRequest),
        }
      );
      const res = await result.json();
      const validRole = ["admin", "patient", "doctor"].includes(res.role);

      if (result.ok && validRole && res.responseCode !== 1) {
        sessionStorage.setItem("active-" + res.role, JSON.stringify(res));
        toast.success("Logged in successfully!");
        setTimeout(() => {
          navigate("/home");
          window.location.reload();
        }, 1500);
        return;
      }
      toast.error(res.responseMessage || "Invalid login details");
    } catch (error) {
      toast.error("Login failed. Try again.");
    }
    setSaving(false);
  };

  return (
    <div className="container">
      <div className="hms-form-card" style={{ maxWidth: "420px" }}>
        <h3>User Login</h3>
        <form onSubmit={loginAction}>
          <div className="mb-3">
            <label className="form-label">User Role</label>
            <select
              className="form-select"
              name="role"
              value={loginRequest.role}
              onChange={handleUserInput}
              required
            >
              <option value="">Select Role</option>
              <option value="admin">Admin</option>
              <option value="patient">Patient</option>
              <option value="doctor">Doctor</option>
            </select>
          </div>
          <div className="mb-3">
            <label className="form-label">Email Id</label>
            <input
              type="email"
              className="form-control"
              name="emailId"
              value={loginRequest.emailId}
              onChange={handleUserInput}
              required
            />
          </div>
          <div className="mb-4">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-control"
              name="password"
              value={loginRequest.password}
              onChange={handleUserInput}
              required
            />
          </div>
          <div className="text-center">
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? "Logging in..." : "Login"}
            </button>
          </div>
        </form>
      </div>
      <ToastContainer position="top-center" autoClose={1500} />
    </div>
  );
};

export default UserLoginForm;
