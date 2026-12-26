
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer, toast } from "react-toastify";
import "../UserComponent/UserForm.css";

const AddAppointment = () => {
  const navigate = useNavigate();
  const patient = JSON.parse(sessionStorage.getItem("active-patient"));
  const today = new Date().toLocaleDateString("en-CA");

  const [problem, setProblem] = useState("");
  const [appointmentDate, setAppointmentDate] = useState("");
  const [saving, setSaving] = useState(false);

  const saveAppointment = async (event) => {
    event.preventDefault();

    if (!patient) {
      toast.error("Please login as patient");
      return;
    }
    if (!problem.trim()) {
      toast.error("Please describe your problem");
      return;
    }

    setSaving(true);
    try {
      const result = await fetch(
        "https://hospitality-management-6gzz.onrender.com/api/appointment/patient/add",
        {
          method: "POST",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            patientId: patient.id,
            problem: problem.trim(),
            appointmentDate,
          }),
        }
      );
      const res = await result.json();

      if (result.ok && res.responseCode !== 1) {
        toast.success("Appointment booked successfully!");
        setTimeout(() => navigate("/patient/appointments/"), 2000);
        return;
      }
      toast.error(res.responseMessage || "Booking failed");
    } catch (error) {
      toast.error("Booking failed. Try again.");
    }
    setSaving(false);
  };

  return (
    <div className="container">
      <div className="hms-form-card" style={{ maxWidth: "480px" }}>
        <h3>Take Appointment</h3>
        <form onSubmit={saveAppointment}>
          <div className="mb-3">
            <label className="form-label">Problem</label>
            <textarea
              className="form-control"
              rows="3"
              value={problem}
              onChange={(e) => setProblem(e.target.value)}
              placeholder="Mention your problem here..."
              required
            />
          </div>
          <div className="mb-4">
            <label className="form-label">Appointment Date</label>
            <input
              type="date"
              className="form-control"
              min={today}
              value={appointmentDate}
              onChange={(e) => setAppointmentDate(e.target.value)}
              required
            />
          </div>
          <div className="text-center">
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? "Booking..." : "Take Appointment"}
            </button>
          </div>
        </form>
      </div>
      <ToastContainer position="top-center" autoClose={2000} />
    </div>
  );
};

export default AddAppointment;
