import React from "react";
import Catalogue from "./Catalogue";
import Contact from "./Contact";
import About from "./About";
import { Route, Routes, Link } from "react-router-dom";

const App = () => {
  return (
    <>
      {/* HEADER */}
      <header>
        <nav className="navbar navbar-expand-md navbar-dark fixed-top bg-dark">
          <div className="container">
            <a className="navbar-brand" href="#">ESEN Recettes</a>

            <div className="collapse navbar-collapse" id="navbarCollapse">
              <ul className="navbar-nav me-auto mb-2 mb-md-0">
                <li className="nav-item">
                  <Link className="nav-link" to="/">Accueil</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/about">Qui sommes-nous ?</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/contact">Contact</Link>
                </li>
              </ul>
            </div>
          </div>
        </nav>
      </header>

      {/* MAIN */}
      <main>
        <section className="py-5 text-center container">
          <div className="row py-lg-5">
            <div className="col-lg-6 col-md-8 mx-auto">
              <h1 className="fw-light">ESEN Recettes</h1>
              <p className="lead text-muted">
                Bienvenue sur notre site. Découvrez des milliers d'idées recettes
                et astuces pour ravir vos invités ou simplement pour égayer
                votre quotidien.
              </p>
            </div>
          </div>
        </section>

        <div className="container">
          <Routes>
            <Route path="/" element={<Catalogue />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </div>
      </main>

      {/* FOOTER */}
      <footer className="text-muted py-5">
        <div className="container">
          <p className="mb-1 footer">2025 &copy; ESEN Manouba</p>
        </div>
      </footer>
    </>
  );
};

export default App;
