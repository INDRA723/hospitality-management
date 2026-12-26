import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer, toast } from "react-toastify";
import axios from "axios";
import "./UserForm.css";

const API = "https://hospitality-management-6gzz.onrender.com/api";

const inputs = [
  ["firstName", "First Name", "text"],
  ["lastName", "Last Name", "text"],
  ["emailId", "Email Id", "email"],
  ["password", "Password", "password"],
  ["contact", "Contact No", "number"],
  ["age", "Age", "number"],
  ["experience", "Experience (years)", "number"],
  ["street", "Street", "text"],
  ["city", "City", "text"],
  ["pincode", "Pincode", "number"],
];

const DoctorRegister = () => {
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
    specialist: "",
    experience: "",
  });
  const [image, setImage] = useState(null);
  const [genders, setGenders] = useState([]);
  const [specialists, setSpecialists] = useState([]);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    axios
      .get(API + "/user/gender")
      .then((res) => setGenders(res.data.genders))
      .catch(() => toast.error("Could not load genders"));
    axios
      .get(API + "/doctor/specialist/all")
      .then((res) => setSpecialists(res.data))
      .catch(() => toast.error("Could not load specialists"));
  }, []);

  const handleUserInput = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const saveUser = async (event) => {
    event.preventDefault();
    setSaving(true);

    const formData = new FormData();
    formData.append("image", image);
    formData.append("role", "doctor");
    Object.entries(user).forEach(([key, value]) => formData.append(key, value));

    try {
      const res = await axios.post(API + "/doctor/register", formData);
      if (res.data.responseCode !== 1) {
        toast.success("Doctor registered successfully!");
        setTimeout(() => navigate("/user/doctor/all"), 2000);
        return;
      }
      toast.error(res.data.responseMessage || "Registration failed");
    } catch (error) {
      toast.error(
        error.response?.data?.responseMessage || "Registration failed"
      );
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
        <h3>Register Doctor</h3>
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
          {dropdown("specialist", "Specialist", specialists)}
          <div className="col-md-6">
            <label className="form-label">Doctor Image (under 1 MB)</label>
            <input
              type="file"
              className="form-control"
              accept="image/*"
              onChange={(e) => setImage(e.target.files[0])}
              required
            />
          </div>
          <div className="col-12 text-center mt-4">
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? "Registering..." : "Register Doctor"}
            </button>
          </div>
        </form>
      </div>
      <ToastContainer position="top-center" autoClose={2000} />
    </div>
  );
};

export default DoctorRegister;
