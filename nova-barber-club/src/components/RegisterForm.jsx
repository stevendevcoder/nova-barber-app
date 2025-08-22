import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css';

const RegisterForm = () => {
  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-dark">
      <div className="p-4 rounded" style={{ width: "350px", background: "linear-gradient(to bottom, #3e1f0f, #1b0d07)" }}>
        <h2 className="text-center text-white mb-4">NOVA <br /> BARBER CLUB</h2>
        <h4 className="text-center text-white mb-4">REGÍSTRATE</h4>

        <form>
          <div className="mb-3">
            <input type="text" className="form-control" placeholder="Nombre" required />
          </div>
          <div className="mb-3">
            <input type="email" className="form-control" placeholder="Correo electrónico" required />
          </div>
          <div className="mb-3">
            <input type="password" className="form-control" placeholder="Contraseña" required />
          </div>
          <div className="mb-3">
            <input type="password" className="form-control" placeholder="Confirmar contraseña" required />
          </div>
          <button type="submit" className="btn w-100" style={{ backgroundColor: "#f0b64b", fontWeight: "bold" }}>
            CREAR CUENTA
          </button>
        </form>
      </div>
    </div>
  );
};

export default RegisterForm;