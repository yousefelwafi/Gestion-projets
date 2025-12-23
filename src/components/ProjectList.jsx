// ProjectList.jsx
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProjects, deleteProject } from "../stor/projectsSlice";
import ProjectCard from "./ProjectCard";
import { Link, useLocation } from "react-router-dom";

export default function ProjectList() {
  const location = useLocation();
  const dispatch = useDispatch();
  const { items, status } = useSelector(s => s.projects);
  const [filterStatus, setFilterStatus] = useState("");
  const [filterPriority, setFilterPriority] = useState("");

  
  const isDashboard = location.pathname === "/dashboard";

  
  useEffect(() => {
    if (status === "idle") dispatch(fetchProjects());
  }, [status, dispatch]);

  
  const handleDelete = (id) => {
    if (window.confirm("Supprimer ce projet ?")) dispatch(deleteProject(id));
  };

  const filtered = items.filter(p =>
    (!filterStatus || p.status === filterStatus) &&
    (!filterPriority || p.priority === filterPriority)
  );

  
  const projectsToDisplay = isDashboard ? filtered.slice(0, 4) : filtered;

  return (
    <div>
      
      {!isDashboard && (
        <div className="mb-3 d-flex gap-2">
          <select
            className="form-select"
            style={{ width: 200 }}
            value={filterStatus}
            onChange={e => setFilterStatus(e.target.value)}
          >
            <option value="">Tous statuts</option>
            <option>Devis</option>
            <option>En cours</option>
            <option>En attente</option>
            <option>Terminé</option>
            <option>Annulé</option>
          </select>
          <select
            className="form-select"
            style={{ width: 180 }}
            value={filterPriority}
            onChange={e => setFilterPriority(e.target.value)}
          >
            <option value="">Toutes priorités</option>
            <option>Basse</option>
            <option>Moyenne</option>
            <option>Haute</option>
            <option>Urgente</option>
          </select>

          <Link to="/projects/new" className="btn btn-success ms-auto">Nouveau projet</Link>
        </div>
      )}

      <div className="row">
        {projectsToDisplay.length === 0
          ? <p className="text-center text-muted py-4">Aucun projet.</p>  
          : projectsToDisplay.map(p => (
            <div className={isDashboard ? "col-md-6 col-lg-3 mb-3" : "col-md-6 col-lg-4 mb-4"} key={p.id}>
              <ProjectCard project={p} onDelete={handleDelete} />
            </div>
          ))
        }
      </div>

      {isDashboard && filtered.length > 4 && (
        <div className="text-center mt-3">
          <Link to="/projects" className="btn btn-outline-primary">
            Voir tous les projets ({filtered.length})
            <i className="bi bi-arrow-right ms-2"></i>
          </Link>
        </div>
      )}
    </div>
  );
}