import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import ContactForm from "../components/ContactForm";

const Contact = () => {
  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-dark">
      <div className="p-4 rounded" style={{ width: "350px", background: "linear-gradient(to bottom, #3e1f0f, #1b0d07)" }}>
        <h2 className="text-center text-white mb-4">NOVA <br /> BARBER CLUB</h2>
        <h4 className="text-center text-white mb-4">CONTACTO</h4>
        <ContactForm />
      </div>
    </div>
  );
};

export default Contact;