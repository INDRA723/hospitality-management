import { Link } from "react-router-dom";
import "./Carousel.css";

const Carousel = () => {
  return (
    <div className="hms-hero">
      <h1>Healthcare for Your Family's Health</h1>
      <p>
        Book appointments from home and get treatment from our specialist
        doctors.
      </p>
      <Link to="/user/patient/register" className="btn btn-light">
        Register as Patient
      </Link>
      <Link to="/about" className="btn btn-outline-light">
        Learn More
      </Link>
    </div>
  );
};

export default Carousel;
