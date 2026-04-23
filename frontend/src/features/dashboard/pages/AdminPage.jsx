import { Link } from "react-router-dom";
import { useAuth } from "../../auth/AuthContext";

export default function AdminPage() {
  const { user } = useAuth();

  return (
    <main className="dashboard-shell">
      <header className="topbar">
        <div>
          <p className="pill">Restricted Area</p>
          <h1>Admin Console</h1>
        </div>
        <Link to="/dashboard">Back to dashboard</Link>
      </header>

      <section className="panel-card">
        <h2>Access Granted</h2>
        <p>
          Welcome, {user?.name}. This page is available only to users with the <strong>admin</strong> role.
        </p>
      </section>
    </main>
  );
}
