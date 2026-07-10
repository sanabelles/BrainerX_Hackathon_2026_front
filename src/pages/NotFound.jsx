import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section>
      <div className="container empty-state">
        <h1 style={{ fontSize: '1.8rem', color: 'var(--purple-deep)', marginBottom: 10 }}>404</h1>
        <p>Page introuvable / Page not found.</p>
        <Link to="/" className="btn btn-primary" style={{ marginTop: 16 }}>Accueil</Link>
      </div>
    </section>
  );
}
