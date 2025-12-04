import React, { useState, useEffect } from "react";
import Recette from "./Recette";
import { collection, getDocs } from "firebase/firestore";
import { db } from "./firebase";

const Catalogue = () => {
  const [recettes, setRecettes] = useState([]);

  useEffect(() => {
    const chargerRecettes = async () => {
      const colRef = collection(db, "recettes");
      const snapshot = await getDocs(colRef);

      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setRecettes(data);
      //console.log("Recettes chargées :", data); // ← Vérification
    };

    chargerRecettes();
  }, []);

  return (
    <div className="container mt-4">
      <h2>Catalogue des recettes</h2>

      <div className="row">
        {recettes.map((r) => (
          <Recette
            key={r.id}
            nom={r.nom}
            photo={r.photo}
            calories={r.calories}
            ingredients={r.ingrédients}
            preparation={r.preparation}
          />
        ))}
      </div>
    </div>
  );
};

export default Catalogue;
