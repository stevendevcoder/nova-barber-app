import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css';

const ContactForm = () => {
  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-dark">
      <div className="p-4 rounded" style={{ width: "350px", background: "linear-gradient(to bottom, #3e1f0f, #1b0d07)" }}>
        <h2 className="text-center text-white mb-4">CONTACTO</h2>

        <form>
          <div className="mb-3">
            <input type="text" className="form-control" placeholder="Nombre" />
          </div>
          <div className="mb-3">
            <input type="email" className="form-control" placeholder="Correo electrónico" />
          </div>
          <div className="mb-3">
            <textarea className="form-control" placeholder="Mensaje" rows="3"></textarea>
          </div>
          <button type="submit" className="btn w-100" style={{ backgroundColor: "#f0b64b", fontWeight: "bold" }}>
            ENVIAR MENSAJE
          </button>
        </form>
      </div>
    </div>
  );
};

export default ContactForm;