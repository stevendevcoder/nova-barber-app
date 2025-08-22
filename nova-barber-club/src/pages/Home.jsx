import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="d-flex flex-column justify-content-center align-items-center vh-100 bg-dark text-white">
      <h1 className="mb-4">Welcome to NOVA BARBER CLUB</h1>
      <p className="mb-4">Your one-stop destination for all your grooming needs.</p>
      <div>
        <Link to="/login" className="btn btn-warning me-2">Login</Link>
        <Link to="/register" className="btn btn-light">Register</Link>
      </div>
    </div>
  );
};

export default Home;