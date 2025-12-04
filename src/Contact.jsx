import React, { useState } from "react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Merci pour votre message ! Nous vous répondrons bientôt.");
  };

  return (
    <div className="container py-5">
      <h1 className="fw-light mb-4">Contactez-nous</h1>

      <p className="text-muted mb-4">
        Vous avez une question, une suggestion ou souhaitez proposer une recette ?
        Remplissez le formulaire ci-dessous. Nous reviendrons vers vous dès que possible.
      </p>

      <form onSubmit={handleSubmit} className="border p-4 rounded shadow-sm bg-light">

        {/* NOM */}
        <div className="mb-3">
          <label htmlFor="name" className="form-label">Nom complet</label>
          <input
            type="text"
            id="name"
            name="name"
            className="form-control"
            placeholder="Votre nom et prénom"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        {/* EMAIL */}
        <div className="mb-3">
          <label htmlFor="email" className="form-label">Adresse email</label>
          <input
            type="email"
            id="email"
            name="email"
            className="form-control"
            placeholder="exemple@email.com"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        {/* MESSAGE */}
        <div className="mb-3">
          <label htmlFor="message" className="form-label">Message</label>
          <textarea
            id="message"
            name="message"
            className="form-control"
            rows="5"
            placeholder="Écrivez votre message ici..."
            value={formData.message}
            onChange={handleChange}
            required
          ></textarea>
        </div>

        {/* BOUTON */}
        <button type="submit" className="btn btn-primary">
          Envoyer le message
        </button>
      </form>
    </div>
  );
};

export default Contact;
