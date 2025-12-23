import { Link } from "react-router-dom";
import { useEffect } from "react";
import "./Navbar.css";
import Icon from "../Icon"


export default function Navbar() {
  useEffect(()=>{
     document.title = "Gestion projet"
  },0)
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light  d-flex justify-content-between">
              <div className="nav-container">
          <div className="nav-logo">
            <div className="nav-logo-icon">
             <h1 className="fw-bold mt-3">
          <Link className="navbar-brand d-flex align-items-center gap-2 p-1" to="/">
              <Icon name="Briefcase" size={48} color="var(--bs-primary)" />
        Freelance - Youssef
          </Link>
      </h1>
            </div>
          </div>
          </div>
          <div>

    <Link to="/dashboard" className="access-btn">
      <span className="text">Accès à l'application</span>
      <Icon name="ArrowRight" size={20} color="#fff" className="arrow" />
    </Link>
          </div>


    </nav>
  );
}
