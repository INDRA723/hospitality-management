import "../UserComponent/UserForm.css";

const AboutUs = () => {
  return (
    <div className="container">
      <div className="hms-form-card">
        <h3>About Us</h3>
        <p>
          Hospital Management System is a web application to manage patients,
          doctors and appointments in one place.
        </p>
        <ul>
          <li>Patients register and book appointments</li>
          <li>Admin adds doctors and assigns appointments</li>
          <li>Doctors update treatment details</li>
        </ul>
        <p className="mb-0">
          <b>Built with:</b> React, Spring Boot, Spring Security, Spring Data
          JPA and MySQL.
        </p>
      </div>
    </div>
  );
};

export default AboutUs;
