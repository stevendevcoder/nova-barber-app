import React, { useState } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';

const ContactForm = () => {
  const [form, setForm] = useState({ nombre: "", email: "", mensaje: "" });
  const [success, setSuccess] = useState("");

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setSuccess("");
  };

  const handleSubmit = e => {
    e.preventDefault();
    if (!form.nombre || !form.email || !form.mensaje) return;
    setSuccess("¡Mensaje enviado!");
    setForm({ nombre: "", email: "", mensaje: "" });
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-dark">
      <div className="p-4 rounded" style={{ width: "350px", background: "linear-gradient(to bottom, #3e1f0f, #1b0d07)" }}>
        <h2 className="text-center text-white mb-4">Contacto</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <input type="text" name="nombre" className="form-control" placeholder="Nombre"
              value={form.nombre} onChange={handleChange} required />
          </div>
          <div className="mb-3">
            <input type="email" name="email" className="form-control" placeholder="Correo electrónico"
              value={form.email} onChange={handleChange} required />
          </div>
          <div className="mb-3">
            <textarea name="mensaje" className="form-control" placeholder="Mensaje"
              value={form.mensaje} onChange={handleChange} required />
          </div>
          {success && <div className="text-success mb-3">{success}</div>}
          <button type="submit" className="btn w-100" style={{ backgroundColor: "#f0b64b", fontWeight: "bold" }}>
            ENVIAR
          </button>
        </form>
      </div>
    </div>
  );
};

export default ContactForm;