import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer, toast } from "react-toastify";
import axios from "axios";
import "./UserForm.css";

const API = "https://hospitality-management-6gzz.onrender.com/api";
const LOGIN_PATH = "/user/login";

const inputs = [
  ["firstName", "First Name", "text"],
  ["lastName", "Last Name", "text"],
  ["emailId", "Email Id", "email"],
  ["password", "Password", "password"],
  ["contact", "Contact No", "number"],
  ["age", "Age", "number"],
  ["street", "Street", "text"],
  ["city", "City", "text"],
  ["pincode", "Pincode", "number"],
];

const UserRegister = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState({
    firstName: "",
    lastName: "",
    emailId: "",
    password: "",
    contact: "",
    street: "",
    city: "",
    pincode: "",
    age: "",
    sex: "",
    bloodGroup: "",
    specialist: "",
  });
  const [genders, setGenders] = useState([]);
  const [bloodGroups, setBloodGroups] = useState([]);
  const [saving, setSaving] = useState(false);

  let role = "";
  if (document.URL.indexOf("admin") !== -1) role = "admin";
  else if (document.URL.indexOf("patient") !== -1) role = "patient";
  else if (document.URL.indexOf("doctor") !== -1) role = "doctor";

  useEffect(() => {
    axios
      .get(API + "/user/gender")
      .then((res) => setGenders(res.data.genders))
      .catch(() => toast.error("Could not load genders"));
    axios
      .get(API + "/patient/bloodgroup/all")
      .then((res) => setBloodGroups(res.data))
      .catch(() => toast.error("Could not load blood groups"));
  }, []);

  const handleUserInput = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const saveUser = async (event) => {
    event.preventDefault();
    setSaving(true);
    try {
      const result = await fetch(API + "/user/register", {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ ...user, role }),
      });
      const res = await result.json();

      if (result.ok && res.responseCode === 0) {
        toast.success("Registered successfully! Please login.");
        setTimeout(() => navigate(LOGIN_PATH), 2000);
        return;
      }
      toast.error(res.responseMessage || "Registration failed");
    } catch (error) {
      toast.error("Server not reachable. Try again.");
    }
    setSaving(false);
  };

  const dropdown = (name, label, options) => (
    <div className="col-md-6">
      <label className="form-label">{label}</label>
      <select
        className="form-select"
        name={name}
        value={user[name]}
        onChange={handleUserInput}
        required
      >
        <option value="">Select {label}</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );

  return (
    <div className="container">
      <div className="hms-form-card">
        <h3>Register {role}</h3>
        <form className="row g-3" onSubmit={saveUser}>
          {inputs.map(([name, label, type]) => (
            <div className="col-md-6" key={name}>
              <label className="form-label">{label}</label>
              <input
                type={type}
                className="form-control"
                name={name}
                value={user[name]}
                onChange={handleUserInput}
                required
              />
            </div>
          ))}
          {dropdown("sex", "Gender", genders)}
          {dropdown("bloodGroup", "Blood Group", bloodGroups)}
          <div className="col-12 text-center mt-4">
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? "Registering..." : "Register"}
            </button>
          </div>
        </form>
      </div>
      <ToastContainer position="top-center" autoClose={2000} />
    </div>
  );
};

export default UserRegister;
