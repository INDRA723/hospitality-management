import { Link } from "react-router-dom";
import logo from "../images/h_logo.png";
import RoleNav from "./RoleNav";
import "./Header.css";

const Header = () => {
  return (
    <div>
         <nav className="navbar navbar-expand-lg navbar-light sticky-top hms-nav">
        <div className="container-fluid">
          <img
            src={logo}
            width="40"
            height="40"
            className="d-inline-block align-top"
            alt="Hospital logo"
          />
          <Link to="/" className="navbar-brand hms-brand">
            <span className="text-color">Hospital Management System</span>
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
               <Link to="/home" className="nav-link active">
                     <b className="text-color">Home</b>
                      </Link>
                     </li>
              <li className="nav-item">
                <Link
                  to="/about"
                  className="nav-link active"
                  aria-current="page"
                >
                  <b className="text-color">About Us</b>
                </Link>
              </li>

              <li className="nav-item">
                <Link
                  to="/contact"
                  className="nav-link active"
                  aria-current="page"
                >
                  <b className="text-color">Contact Us</b>
                </Link>
              </li>
            </ul>

            <RoleNav />
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Header;
