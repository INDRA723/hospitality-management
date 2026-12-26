
import "../UserComponent/UserForm.css";

const ContactUs = () => {
  return (
    <div className="container">
      <div className="hms-form-card text-center" style={{ maxWidth: "480px" }}>
        <h3>Contact Us</h3>
        <p>Questions or feedback about this project? Reach out here.</p>
        <p>
          <a href="https://github.com/INDRA723" target="_blank" rel="noreferrer">
            GitHub
          </a>
        </p>
        <p className="mb-0">
          <a
            href="https://indra-723-github-io.vercel.app"
            target="_blank"
            rel="noreferrer"
          >
            Portfolio
          </a>
        </p>
      </div>
    </div>
  );
};

export default ContactUs;
