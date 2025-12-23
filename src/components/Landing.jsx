import styled from 'styled-components';
import { Link } from "react-router-dom";
import Icon from "../Icon";
import Navbar from "./Navbar";
import heroBg from "../img/useres.jpg";
import { Users} from 'lucide-react';
import img from "../img/Youssef.jpg";
import img1 from "../img/Jamal.jpg";
import Footer from "./Footer";

export default function Landing() {  
  
  return (
    <>
    <Navbar />
<section
  style={{
    width: "100%",
    maxWidth: "1600px",       
    height: "100%",
    maxHeight: "1000px",      
    minHeight: "100vh",
    backgroundImage: `url(${heroBg})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "white",
    position: "relative",
    margin: "0 auto",         
  }}
>
<section
  style={{
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",    alignItems: "center",     
    height: "100vh",          
  }}
>
  <h1 style={{ color: "hsla(196, 70%, 94%, 1.00)", fontSize: "60px" }}>
    Gestion de projet Freelance
  </h1>
  <p style={{ color: "hsla(198, 100%, 90%, 1.00)", fontSize: "30px" }}>Centralise tes projets, suis leur avancement et calcule tes revenus facilement.</p>
 <Link to="/dashboard" className="access-btn">
      <span className="text">Accès à l'application</span>
      <Icon name="ArrowRight" size={20} color="#fff" className="arrow" />
    </Link>
</section>
</section>
<section className='d-flex justify-content-evenly'>
    <section>
    <StyledWrapper>
      <div className="card" >
        <p className="card-title">Centralisez vos projets , Suivez leur avancement en temps réel</p>
        <p className="small-desc" style={{fontFamily: "cursive"}}>
          Application web pour la gestion de projets freelance. Elle permet à un consultant de centraliser des projets, suivre leur avancement et calculer leur  revenus. 
        </p>
        <div className="go-corner">
          <div className="go-arrow">→</div>
        </div>
      </div>
    </StyledWrapper>
    </section>
    <section>
    <StyledWrapper>
      <div className="card " style={{height: "400px"}}>
        <p className="card-title p-1"> Fonctionnalités</p>
        <p className="small-desc" style={{fontFamily: "cursive"}}>
          - Ajouter / modifier / supprimer un projet <br />- Filtre par statut et priorité <br />-Badges selon statut <br />-Calculs automatiques revenus et Taux réusiter
        </p>
        <div className="go-corner">
          <div className="go-arrow">→</div>
        </div>
      </div>
    </StyledWrapper>
    </section>
</section> 

<section className="text-center">
    
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
            <Users className="w-8 h-8 text-blue-600" />
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Notre Équipe
          </h2>
        </div>
        </div>
        <main className="d-flex justify-content-evenly">

            <div className="col-md-4">
              
      <div className="card team-card text-center p-5 w-100">
        <img
          src={img}
          alt="Yousssef"
          className="team-img mb-3"
        />
        <h5 className="fw-bold">Youssef El WAFI</h5>
        <p className="text-muted mb-3"> +212771730848 <br /> yousseflwafi9@gmail.com </p>

        <div className="d-flex justify-content-center gap-3">
          <i className="bi bi-linkedin text-primary fs-5"></i>
          <i className="bi bi-github text-dark fs-5"></i>
          <i className="bi bi-envelope text-secondary fs-5"></i>
        </div>
      </div>
    </div>

    <div className="col-md-4">
      <div className="card team-card text-center p-5 w-100">
        <img
          src={img1}
          alt="Jamal"
          className="team-img mb-3"
          />
        <h5 className="fw-bold">Jamal Eddib</h5>
        <p className="text-muted mb-3"> +212772792952 <br /> jamaleddibe@gmail.com </p>

        <div className="d-flex justify-content-center gap-3">
          <i className="bi bi-linkedin text-primary fs-5"></i>
          <i className="bi bi-github text-dark fs-5"></i>
          <i className="bi bi-envelope text-secondary fs-5"></i>
        </div>
      </div>
    </div>
          </main>
</section>

      <Footer />
      

      <style>{`
        .team-card {
          width: 260px;
          background: white;
          border-radius: 16px;
          padding: 20px;
          text-align: center;
          box-shadow: 0 8px 20px rgba(0,0,0,0.1);
          transition: transform 0.3s ease;
        }

        .team-card:hover {
          transform: translateY(-8px);
        }

        .team-avatar {
          width: 120px;
          height: 120px;
          border-radius: 50%;
          border: 4px solid #0d6efd;
          margin-bottom: 15px;
        }

        .team-name {
          color: #0d6efd;
          margin: 0;
        }

        .team-role {
          color: #6c757d;
          font-size: 14px;
          margin-bottom: 12px;
        }

        .team-members p {
          margin: 5px 0;
          font-size: 14px;
        }

        .team-btn {
          margin-top: 15px;
          background: #0d6efd;
          color: white;
          border: none;
          padding: 10px 18px;
          border-radius: 20px;
          cursor: pointer;
        }

        .team-btn:hover {
          background: #084298;
        }
      `}</style>
    </>
  );
 }




const StyledWrapper = styled.div`
  .card-title {
    color: #262626;
    font-size: 1.5em;
    line-height: normal;
    font-weight: 700;
    margin-bottom: 0.5em;
  }

  .small-desc {
    font-size: 1em;
    font-weight: 400;
    line-height: 1.5em;
    color: #452c2c;
  }

  .small-desc {
    font-size: 1em;
  }

  .go-corner {
    display: flex;
    align-items: center;
    justify-content: center;
    position: absolute;
    width: 2em;
    height: 2em;
    overflow: hidden;
    top: 0;
    right: 0;
    background: linear-gradient(135deg, #6293c8, #384c6c);
    border-radius: 0 4px 0 32px;
  }

  .go-arrow {
    margin-top: -4px;
    margin-right: -4px;
    color: white;
    font-family: courier, sans;
  }

  .card {
    display: block;
    position: relative;
    max-width: 300px;
    max-height: 320px;
    background-color: #f2f8f9;
    border-radius: 10px;
    padding: 2em 1.2em;
    margin: 12px;
    text-decoration: none;
    z-index: 0;
    overflow: hidden;
    background: linear-gradient(to bottom, #c3e6ec, #a7d1d9);
    font-family: Arial, Helvetica, sans-serif;
  }

  .card:before {
    content: '';
    position: absolute;
    z-index: -1;
    top: -16px;
    right: -16px;
    background: linear-gradient(135deg, #364a60, #384c6c);
    height: 32px;
    width: 32px;
    border-radius: 32px;
    transform: scale(1);
    transform-origin: 50% 50%;
    transition: transform 0.35s ease-out;
  }

  .card:hover:before {
    transform: scale(28);
  }

  .card:hover .small-desc {
    transition: all 0.5s ease-out;
    color: rgba(255, 255, 255, 0.8);
  }

  .card:hover .card-title {
    transition: all 0.5s ease-out;
    color: #ffffff;
  }`;
