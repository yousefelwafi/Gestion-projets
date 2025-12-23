export default function Footer(){
   return (
    <footer className=" text-light pt-5 pb-3 mt-1" style={{backgroundColor: "#578de4ff "}}>
      <div className="container">
        <div className="row">
          <div className="col-md-4 mb-4">
            <h5 className="fw-bold">Youssef Freelance</h5>
            <p>Freelance consultant en développement web à Rabat. Suivi et gestion de projets simplifiés.</p>
          </div>
          <div className="col-md-4 mb-4">
            <h5 className="fw-bold">Liens </h5>
            <ul className="list-unstyled">
              <li><a href="#about" className="text-light text-decoration-none">À propos</a></li>
              <li><a href="#services" className="text-light text-decoration-none">Services</a></li>
              <li><a href="#contact" className="text-light text-decoration-none">Contact</a></li>
            </ul>
          </div>
          <div className="col-md-4 mb-4">
            <h5 className="fw-bold">Contact & Réseaux</h5>
            <p>
              <i className="bi bi-envelope-at-fill me-2"></i> yousseffreelance@gmail.com
            </p>
            <div className="d-flex gap-3">
              <a href="#" className="text-light fs-5"><i className="bi bi-linkedin"></i></a>
              <a href="#" className="text-light fs-5"><i className="bi bi-github"></i></a>
              <a href="#" className="text-light fs-5"><i className="bi bi-twitter"></i></a>
            </div>
          </div>
        </div>
        <hr className="border-secondary" />
        <div className="text-center">
          <p className="mb-0">&copy; {new Date().getFullYear()} Youssef Freelance. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}
