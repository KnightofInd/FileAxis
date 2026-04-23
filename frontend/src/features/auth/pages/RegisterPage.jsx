import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../AuthContext";

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "user",
  });
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  function onChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function onSubmit(event) {
    event.preventDefault();
    setIsSubmitting(true);
    setError("");

    const result = await register(form);

    setIsSubmitting(false);

    if (!result.ok) {
      setError(result.message);
      return;
    }

    navigate("/dashboard");
  }

  return (
    <section className="auth-shell">
      <div className="brand-column">
        <p className="pill">Phase 1</p>
        <h1>Create your FileAxis account.</h1>
        <p>
          This initializes your JWT session and unlocks protected document routes.
        </p>
      </div>

      <form className="auth-card" onSubmit={onSubmit}>
        <h2>Register</h2>
        <label>
          Full Name
          <input type="text" name="name" value={form.name} onChange={onChange} required />
        </label>

        <label>
          Email
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={onChange}
            required
            autoComplete="email"
          />
        </label>

        <label>
          Password
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={onChange}
            minLength={6}
            required
            autoComplete="new-password"
          />
        </label>

        <label>
          Role
          <select name="role" value={form.role} onChange={onChange}>
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>
        </label>

        {error ? <p className="form-error">{error}</p> : null}

        <button className="primary-btn" type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Creating account..." : "Create account"}
        </button>

        <p className="inline-note">
          Already have access? <Link to="/login">Sign in</Link>
        </p>
      </form>
    </section>
  );
}
