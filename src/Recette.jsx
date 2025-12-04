import React, { useState } from "react";

const Recette = ({ nom, photo, calories, ingredients = [], preparation = "" }) => {
  
  const [show, setShow] = useState(false);

  return (
    <div className="col-md-3">
      <div className="card">
        <img src={`/${photo}`} className="card-img-top" alt={nom} />

        <div className="card-body">
          <h5 className="card-title">{nom}</h5>
          <p className="card-text">Calories : {calories}</p>

          <button
            className="btn btn-success"
            onClick={() => setShow(!show)}
          >
            {show ? "Cacher" : "Afficher"}
          </button>

          {/* --- DÉTAILS AFFICHÉS SI show === true --- */}
          {show && (
            <div className="mt-3">
              <h6>Ingrédients :</h6>
              <ul>
                {ingredients.map((ing, index) => (
                  <li key={index}>{ing}</li>
                ))}
              </ul>

              <h6>Préparation :</h6>

              <div
                dangerouslySetInnerHTML={{ __html: preparation }}
              ></div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default Recette;
