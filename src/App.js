import './App.css';

function App() {
  return (
    <div>
      <header>
        <h1>Gestion du Personnel Administratif</h1>
        <nav>
          <ul>
            <li><a href="#" className="active" data-section="dashboard">Tableau de bord</a></li>
            <li><a href="#" data-section="personnel">Personnel</a></li>
            <li><a href="#" data-section="conges">Congés</a></li>
            <li><a href="#" data-section="evaluations">Évaluations</a></li>
            <li><a href="#" data-section="statistiques">Statistiques</a></li>
          </ul>
        </nav>
      </header>

      <main>
        {/* SECTION TABLEAU DE BORD */}
        <section id="dashboard" className="content-section active">
          <h2>Tableau de bord</h2>
          <div className="stats-container">
            <div className="stat-card">
              <h3>Total Personnel</h3>
              <p id="total-personnel">0</p>
            </div>
            <div className="stat-card">
              <h3>En congé</h3>
              <p id="en-conge">0</p>
            </div>
            <div className="stat-card">
              <h3>Évaluations en attente</h3>
              <p id="evaluations-attente">0</p>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <p>Système de Gestion du Personnel Administratif &copy; 2023</p>
      </footer>
    </div>
  );
}

export default App;
