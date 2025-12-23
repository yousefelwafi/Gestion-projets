
import { useEffect } from "react";                  
import { useDispatch, useSelector } from "react-redux";
import { fetchProjects } from "../stor/projectsSlice";  
import ProjectList from "./ProjectList";                
import { Link } from "react-router-dom";
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line
} from "recharts";

export default function Dashboard() {
  const dispatch = useDispatch(); 
  const { items, status } = useSelector(s => s.projects);

  // Charger les projets si ce n'est pas encore fait (status = "idle")
  useEffect(() => { 
    if (status === "idle") dispatch(fetchProjects()); 
  }, [status, dispatch]);

  // Calcul du revenu total : somme des revenus des projets terminés
  const totalRevenue = items.reduce(
    (acc, p) => acc + (p.status === "Terminé" ? (p.revenue || p.budget) : 0), 
    0
  );

  // Calcul du budget des projets actifs ("En cours" ou "En attente")
  const activeBudget = items.reduce((acc, p) => {
    if (["En cours", "En attente"].includes(p.status)) {
      acc += Number(p.budget) || 0;
    }
    return acc;
  }, 0);

  // Nombre de projets actifs (non terminés et non annulés)
  const nbActive = items.filter(p => !["Terminé", "Annulé"].includes(p.status)).length;

  // Taux de réussite : proportion des projets terminés par rapport aux projets non annulés
  const tauxReussite = items.length 
    ? Math.round(
        (items.filter(p => p.status === "Terminé").length / 
         items.filter(p => !["Annulé"].includes(p.status)).length) * 100
      ) 
    : 0;

  // Données pour le diagramme circulaire des statuts
  const statusData = [
    { name: "Terminé", value: items.filter(p => p.status === "Terminé").length, color: "#28a745" },
    { name: "En cours", value: items.filter(p => p.status === "En cours").length, color: "#007bff" },
    { name: "En attente", value: items.filter(p => p.status === "En attente").length, color: "#ffc107" },
    { name: "Devis", value: items.filter(p => p.status === "Devis").length, color: "#17a2b8" },
    { name: "Annulé", value: items.filter(p => p.status === "Annulé").length, color: "#6c757d" },
  ];

  // Données pour le diagramme à barres des priorités
  const priorityData = [
    { name: "Urgente", value: items.filter(p => p.priority === "Urgente").length, color: "#dc3545" },
    { name: "Haute", value: items.filter(p => p.priority === "Haute").length, color: "#fd7e14" },
    { name: "Moyenne", value: items.filter(p => p.priority === "Moyenne").length, color: "#ffc107" },
    { name: "Basse", value: items.filter(p => p.priority === "Basse").length, color: "#20c997" },
  ];

  // Données pour l'évolution des projets terminés par mois (exemple)
  const monthlyData = [
    { mois: "Jan", terminés: 3 },
    { mois: "Fév", terminés: 5 },
    { mois: "Mar", terminés: 4 },
    { mois: "Avr", terminés: 7 },
    { mois: "Mai", terminés: 6 },
    { mois: "Juin", terminés: 8 },
  ];

  return (
    <div className="container-fluid">
      <div className="row">
        <div className="col-md-3 col-lg-2 d-md-block bg-light sidebar">
          <h3>Menu</h3>
          <div className="position-sticky pt-3">
            <ul className="nav flex-column">
              <li className="nav-item">
                <Link className="nav-link active" to="/dashboard">
                  <i className="bi bi-speedometer2 me-2"></i>
                  Dashboard
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/projects">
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

            <h6 className="sidebar-heading d-flex justify-content-between align-items-center px-3 mt-4 mb-1 text-muted">
              <span>Statistiques</span>
            </h6>
            <ul className="nav flex-column mb-2">
              <li className="nav-item">
                <span className="nav-link">
                  <i className="bi bi-currency-dollar me-2"></i>
                  Revenu: <strong>{totalRevenue} MAD</strong>
                </span>
              </li>
              <li className="nav-item">
                <span className="nav-link">
                  <i className="bi bi-cash-stack me-2"></i>
                  Budget en cours: <strong>{activeBudget} MAD</strong>
                </span>
              </li>
              <li className="nav-item">
                <span className="nav-link">
                  <i className="bi bi-folder me-2"></i>
                  Projets actifs: <strong>{nbActive}</strong>
                </span>
              </li>
              <li className="nav-item">
                <span className="nav-link">
                  <i className="bi bi-graph-up me-2"></i>
                  Taux réussite: <strong>{tauxReussite}%</strong>
                </span>
              </li>
            </ul>

            <div className="mt-4 p-3 border-top">
              <small className="text-muted">
                 <strong>YOUSSEF • FREELNACE </strong><br/>
                
              </small>
            </div>
          </div>
        </div>

        <main className="col-md-9 ms-sm-auto col-lg-10 px-md-4">
          <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
            <h1 className="h2">
              <i className="bi bi-speedometer2 me-2"></i>
              Dashboard
            </h1>
            <div className="btn-toolbar mb-2 mb-md-0">
              <Link to="/projects/new" className="btn btn-sm btn-outline-primary">
                <i className="bi bi-plus-circle me-1"></i>
                Nouveau projet
              </Link>
            </div>
          </div>

        
          <div className="row mb-4">
            <div className="col-xl-3 col-md-6 mb-4">
              <div className="card border-left-primary shadow h-100 py-2">
                <div className="card-body">
                  <div className="row no-gutters align-items-center">
                    <div className="col mr-2">
                      <div className="text-xs font-weight-bold text-primary text-uppercase mb-1">
                        Revenu total
                      </div>
                      <div className="h5 mb-0 font-weight-bold text-gray-800">
                        {totalRevenue.toLocaleString()} MAD
                      </div>
                    </div>
                    <div className="col-auto">
                      <i className="bi bi-currency-dollar fs-1 text-primary"></i>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-xl-3 col-md-6 mb-4">
              <div className="card border-left-success shadow h-100 py-2">
                <div className="card-body">
                  <div className="row no-gutters align-items-center">
                    <div className="col mr-2">
                      <div className="text-xs font-weight-bold text-success text-uppercase mb-1">
                        Budget en cours
                      </div>
                      <div className="h5 mb-0 font-weight-bold text-gray-800">
                        {activeBudget.toLocaleString()} MAD
                      </div>
                    </div>
                    <div className="col-auto">
                      <i className="bi bi-cash-stack fs-1 text-success"></i>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-xl-3 col-md-6 mb-4">
              <div className="card border-left-info shadow h-100 py-2">
                <div className="card-body">
                  <div className="row no-gutters align-items-center">
                    <div className="col mr-2">
                      <div className="text-xs font-weight-bold text-info text-uppercase mb-1">
                        Projets actifs
                      </div>
                      <div className="h5 mb-0 font-weight-bold text-gray-800">
                        {nbActive}
                      </div>
                    </div>
                    <div className="col-auto">
                      <i className="bi bi-folder-fill fs-1 text-info"></i>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-xl-3 col-md-6 mb-4">
              <div className="card border-left-warning shadow h-100 py-2">
                <div className="card-body">
                  <div className="row no-gutters align-items-center">
                    <div className="col mr-2">
                      <div className="text-xs font-weight-bold text-warning text-uppercase mb-1">
                        Taux de réussite
                      </div>
                      <div className="h5 mb-0 font-weight-bold text-gray-800">
                        {tauxReussite}%
                      </div>
                    </div>
                    <div className="col-auto">
                      <i className="bi bi-graph-up fs-1 text-warning"></i>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        
          <div className="row mb-4">
            <div className="col-lg-6 mb-4">
              <div className="card shadow">
                <div className="card-header py-3">
                  <h6 className="m-0 font-weight-bold text-primary">
                    <i className="bi bi-pie-chart me-2"></i>
                    Répartition par Statut
                  </h6>
                </div>
                <div className="card-body" style={{ height: "300px" }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={statusData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {statusData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            <div className="col-lg-6 mb-4">
              <div className="card shadow">
                <div className="card-header py-3">
                  <h6 className="m-0 font-weight-bold text-primary">
                    <i className="bi bi-bar-chart me-2"></i>
                    Répartition par Priorité
                  </h6>
                </div>
                <div className="card-body" style={{ height: "300px" }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={priorityData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="value" name="Nombre de projets">
                        {priorityData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>

          <div className="row mb-4">
            <div className="col-12">
              <div className="card shadow">
                <div className="card-header py-3">
                  <h6 className="m-0 font-weight-bold text-primary">
                    <i className="bi bi-graph-up me-2"></i>
                    Évolution des projets terminés (2024)
                  </h6>
                </div>
                <div className="card-body" style={{ height: "300px" }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={monthlyData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="mois" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Line type="monotone" dataKey="terminés" stroke="#4e73df" activeDot={{ r: 8 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>

          <div className="row">
            <div className="col-12">
              <div className="card shadow">
                <div className="card-header py-3 d-flex justify-content-between align-items-center">
                  <h6 className="m-0 font-weight-bold text-primary">
                    <i className="bi bi-list-task me-2"></i>
                    Projets récents
                  </h6>
                  <Link to="/projects" className="btn btn-sm btn-primary">
                    Voir tous <i className="bi bi-arrow-right ms-1"></i>
                  </Link>
                </div>
                <div className="card-body">
                  <ProjectList />
                </div>
              </div>
            </div>
          </div>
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
        
        .sidebar-heading {
          font-size: .75rem;
          text-transform: uppercase;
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
        
        /* Styles pour les cartes */
        .border-left-primary {
          border-left: 0.25rem solid #4e73df !important;
        }
        
        .border-left-success {
          border-left: 0.25rem solid #1cc88a !important;
        }
        
        .border-left-info {
          border-left: 0.25rem solid #36b9cc !important;
        }
        
        .border-left-warning {
          border-left: 0.25rem solid #f6c23e !important;
        }
        
        .shadow {
          box-shadow: 0 0.15rem 1.75rem 0 rgba(58, 59, 69, 0.15) !important;
        }
        
        .text-xs {
          font-size: .7rem;
        }
        
        .text-gray-800 {
          color: #5a5c69 !important;
        }
      `}</style>
    </div>
  );
}