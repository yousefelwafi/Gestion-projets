
import { useEffect } from "react";
import { Link } from "react-router-dom";
import ProjectList from "./ProjectList";

export default function AllProjects() {
  useEffect(() => {
    document.title = "Tous les projets - Gestion Projets";
  }, []);

  return (
    <div className="container-fluid">
      <div className="row">
       
        <div className="col-md-3 col-lg-2 d-md-block bg-light sidebar">
          <h3>Menu</h3>
          <div className="position-sticky pt-3">
            <ul className="nav flex-column">
              <li className="nav-item">
                <Link className="nav-link" to="/dashboard">
                  <i className="bi bi-speedometer2 me-2"></i>
                  Dashboard
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link active" to="/projects">
                  <i className="bi bi-kanban me-2"></i>
                  Tous les projets
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/projects/new">
                  <i className="bi bi-plus-circle me-2"></i>
                  Nouveau projet
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/">
                  <i className="bi bi-house me-2"></i>
                  Accueil
                </Link>
              </li>
            </ul>

            <div className="mt-4 p-3 border-top">
              <small className="text-muted">
                 <strong>YOUSSEF • FREELANCE</strong><br/>
                
              </small>
            </div>
          </div>
        </div>

      
        <main className="col-md-9 ms-sm-auto col-lg-10 px-md-4">
          <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
            <h1 className="h2">
              <i className="bi bi-kanban me-2"></i>
              Tous les Projets
            </h1>
            <div className="btn-toolbar mb-2 mb-md-0">
              <Link to="/projects/new" className="btn btn-sm btn-outline-primary">
                <i className="bi bi-plus-circle me-1"></i>
                Nouveau projet
              </Link>
            </div>
          </div>

        
          <ProjectList />
        </main>
      </div>

   
      <style jsx>{`
        .sidebar {
          position: fixed;
          top: 0;
          bottom: 0;
          left: 0;
          z-index: 100;
          padding: 48px 0 0;
          box-shadow: inset -1px 0 0 rgba(0, 0, 0, .1);
          overflow-y: auto;
        }
        
        .sidebar .nav-link {
          font-weight: 500;
          color: #333;
          padding: 0.75rem 1rem;
          border-radius: 0.375rem;
          margin-bottom: 0.25rem;
        }
        
        .sidebar .nav-link.active {
          color: #007bff;
          background-color: rgba(0, 123, 255, 0.1);
        }
        
        .sidebar .nav-link:hover {
          color: #007bff;
          background-color: rgba(0, 0, 0, 0.05);
        }
        
        .sidebar .nav-link i {
          margin-right: 0.5rem;
          font-size: 1.1rem;
        }
        
        @media (max-width: 767.98px) {
          .sidebar {
            position: static;
            height: auto;
          }
          
          main {
            margin-left: 0;
          }
        }
      `}</style>
    </div>
  );
}