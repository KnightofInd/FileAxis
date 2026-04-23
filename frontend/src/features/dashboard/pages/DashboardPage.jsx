import { Link } from "react-router-dom";
import { useAuth } from "../../auth/AuthContext";

export default function DashboardPage() {
  const { user, logout } = useAuth();

  return (
    <main className="dashboard-shell">
      <header className="topbar">
        <div>
          <p className="pill">FileAxis Workspace</p>
          <h1>Dashboard</h1>
        </div>

        <div className="topbar-actions">
          {user?.role === "admin" ? <Link to="/admin">Admin route</Link> : null}
          <button type="button" onClick={logout}>
            Logout
          </button>
        </div>
      </header>

      <section className="panel-grid">
        <article className="panel-card">
          <h2>Authenticated Session</h2>
          <p>
            You are signed in as <strong>{user?.name}</strong> ({user?.email}).
          </p>
        </article>

        <article className="panel-card">
          <h2>Role-Based Access</h2>
          <p>
            Your role is <strong>{user?.role}</strong>. Admin-only routes are locked for standard users.
          </p>
        </article>
      </section>
    </main>
  );
}
