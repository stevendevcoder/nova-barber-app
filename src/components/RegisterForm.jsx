import React, { useState } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';

const RegisterForm = () => {
  const [form, setForm] = useState({
    nombre: "",
    email: "",
    password: "",
    confirm: ""
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
    setSuccess("");
  };

  const handleSubmit = e => {
    e.preventDefault();
    if (!form.nombre || !form.email || !form.password || !form.confirm) {
      setError("Completa todos los campos");
      return;
    }
    if (form.password.length < 6) {
      setError("La contraseña debe tener al menos 6 caracteres");
      return;
    }
    if (form.password !== form.confirm) {
      setError("Las contraseñas no coinciden");
      return;
    }
    setSuccess("¡Registro exitoso!");
    setForm({ nombre: "", email: "", password: "", confirm: "" });
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-dark">
      <div className="p-4 rounded" style={{ width: "350px", background: "linear-gradient(to bottom, #3e1f0f, #1b0d07)" }}>
        <h2 className="text-center text-white mb-4">NOVA <br /> BARBER CLUB</h2>
        <h4 className="text-center text-white mb-4">REGÍSTRATE</h4>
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
            <input type="password" name="password" className="form-control" placeholder="Contraseña"
              value={form.password} onChange={handleChange} required />
          </div>
          <div className="mb-3">
            <input type="password" name="confirm" className="form-control" placeholder="Confirmar contraseña"
              value={form.confirm} onChange={handleChange} required />
          </div>
          {error && <div className="text-danger mb-3">{error}</div>}
          {success && <div className="text-success mb-3">{success}</div>}
          <button type="submit" className="btn w-100" style={{ backgroundColor: "#f0b64b", fontWeight: "bold" }}>
            CREAR CUENTA
          </button>
        </form>
      </div>
    </div>
  );
};

export default RegisterForm;