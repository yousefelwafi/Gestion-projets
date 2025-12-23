import { Link } from "react-router-dom"; 

const statusBadge = (status) => {
  switch (status) {
    case "Terminé":
      return "bg-success text-white";      
    case "Annulé":
      return "bg-secondary text-white";    
    case "En cours":
      return "bg-primary text-white";      
    case "En attente":
      return "bg-warning";                 
    case "Devis":
      return "bg-info text-white";         
    default:
      return "bg-light";                   
  }
};

export default function ProjectCard({ project, onDelete }) {
  return (
    <div className="card h-100"> 
      <div className="card-body d-flex flex-column">
        <div className="d-flex justify-content-between align-items-start">
          <h5>{project.title}</h5>  
          <span className={`badge ${statusBadge(project.status)}`}>
            {project.status}
          </span>
        </div>
        <p className="mb-1">
          <strong>Client:</strong> {project.client}
        </p>
        <p className="mb-1">
          <strong>Budget:</strong> {project.budget} MAD
        </p>
        <p className="mb-1">
          <strong>Deadline:</strong> {project.deadline}
        </p>
        <p className="mb-2">
          <strong>Priorité:</strong> {project.priority}
        </p>
        <p className="text-muted">{project.description}</p>

        <div className="mt-auto d-flex gap-2">

          <Link
            to={`/projects/edit/${project.id}`}
            className="btn btn-outline-primary btn-sm"
          >
            Éditer
          </Link>

          <button
            className="btn btn-danger btn-sm"
            onClick={() => onDelete(project.id)}
          >
            Supprimer
          </button>
        </div>
      </div>
    </div>
  );
}
