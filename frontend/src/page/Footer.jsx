import { Link } from "react-router-dom";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="hms-footer">
      <div className="container">
        <div className="row">
          <div className="col-md-8 mb-4">
            <h5>Hospital Management System</h5>
            <p>
              Register patients, book appointments and keep track of your
              visits in one place.
            </p>
          </div>
          <div className="col-md-4 mb-4">
            <h5>Quick Links</h5>
            <Link to="/">Home</Link>
            <Link to="/about">About Us</Link>
            <Link to="/contact">Contact Us</Link>
            <Link to="/user/patient/register">Register as Patient</Link>
          </div>
        </div>
        <div className="hms-copy">© 2026 Hospital Management System</div>
      </div>
    </footer>
  );
};

export default Footer;
