function App() {
const nomApp = "TaskFlow";
const nbTaches = 3;
const date = new Date().toLocaleDateString("fr-FR");

const heures = new Date().getHours();
const salutation = heures < 18 ? "Bonjour" :  "Bonsoir";
//----------------------------------------------------------
const etudiants = {
  nom : "Nishii",
  photo : "/etudians.jpg"
};

//<section className="card">
  //<img
    //src={etudiant.photo}
    //alt="Photo de profil de l'étudiante"
    //width="120"
  ///>
  //<h2>{etudiant.nom}</h2>
  //<p>{etudiant.formation}</p>
//</section>

return (
    <main className="app">
      <h1>{nomApp}</h1>
      <h2>{salutation}</h2>

      <img src={etudiants.photo} alt={etudiants.nom} />
      <p>{etudiants.nom}</p>
    </main>
  );
}

export default App;
