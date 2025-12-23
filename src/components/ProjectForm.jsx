import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addProject, updateProject, fetchProjects } from "../stor/projectsSlice";
import { useNavigate, useParams } from "react-router-dom";

// Options  pour les champs "Statut" et "Priorité"
const statuses = ["Devis", "En cours", "En attente", "Terminé", "Annulé"];
const priorities = ["Basse", "Moyenne", "Haute", "Urgente"];

export default function ProjectForm() {
  // Récupère l'id du projet depuis l'URL
  const { id } = useParams();

  // Si id existe, on est en mode édition(update), sinon création(ajout)
  const editMode = Boolean(id);

  const dispatch = useDispatch();

  const navigate = useNavigate();

  const { items, status } = useSelector(state => state.projects);

  // Charger les projets si le status est "idle" (initial)
  useEffect(() => {
    if (status === "idle") dispatch(fetchProjects());
  }, [status, dispatch]);

  // Trouve le projet à éditer (si on est en mode édition)
  const projectToEdit = items.find(p => String(p.id) === String(id));

  const [form, setForm] = useState({
    client: "",
    title: "",
    budget: "",
    deadline: "",
    status: "Devis",
    priority: "Moyenne",
    description: "",
    revenue: 0
  });

  // Remplir le formulaire avec les données du projet à éditer si en mode édition
  useEffect(() => {
    if (editMode && projectToEdit) setForm({ ...projectToEdit });
  }, [editMode, projectToEdit]);

  // Met à jour le state du formulaire à chaque changement d'input
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Préparer les données à envoyer à l'API
    const payload = {
      ...form,
      budget: Number(form.budget),
      revenue: Number(form.revenue || 0)
    };

    if (editMode) {
      // Si édition, mettre à jour le projet existant
      await dispatch(updateProject({ id: projectToEdit.id, project: payload })).unwrap();
    } else {
      // Si création, ajouter un nouveau projet
      await dispatch(addProject(payload)).unwrap();
    }


    navigate("/dashboard");
  };

  return (
    <div className="container">

      <h2>
        {editMode ? (
          <>
            <i className="bi bi-pencil me-1"></i> Modifier le projet
          </>
        ) : (
          <>
            <i className="bi bi-plus-lg me-1"></i> Nouveau projet
          </>
        )}
      </h2>

      <form onSubmit={handleSubmit} className="row g-3">

        <div className="col-md-6">
          <label className="form-label">Client</label>
          <input name="client" value={form.client} onChange={handleChange} required className="form-control" />
        </div>
        <div className="col-md-6">
          <label className="form-label">Titre du projet</label>
          <input name="title" value={form.title} onChange={handleChange} required className="form-control" />
        </div>

        <div className="col-md-4">
          <label className="form-label">Budget (MAD)</label>
          <input name="budget" type="number" min={0}
            step={1}    
            value={form.budget} onChange={handleChange} required className="form-control" />
        </div>
        <div className="col-md-4">
          <label className="form-label">Deadline</label>
          <input name="deadline" type="date" value={form.deadline} onChange={handleChange} required className="form-control" />
        </div>

        <div className="col-md-4">
          <label className="form-label">Statut</label>
          <select name="status" value={form.status} onChange={handleChange} className="form-select">
            {statuses.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <div className="col-md-4">
          <label className="form-label">Priorité</label>
          <select name="priority" value={form.priority} onChange={handleChange} className="form-select">
            {priorities.map(p => <option key={p} value={p}>{p}</option>)}
          </select>
        </div>

        <div className="col-md-4">
          <label className="form-label">Revenu (si terminé)</label>
          <input name="revenue" type="number" value={form.revenue} onChange={handleChange} className="form-control" />
        </div>


        <div className="col-12">
          <label className="form-label">Description</label>
          <textarea name="description" value={form.description} onChange={handleChange} className="form-control" rows="4"></textarea>
        </div>

        <div className="col-12">
          <button className="btn btn-primary" type="submit">{editMode ? "Enregistrer" : "Créer"}</button>
          <button type="button" className="btn btn-secondary ms-2" onClick={() => navigate(-1)}>Annuler</button>
        </div>
      </form>
    </div>
  );
}