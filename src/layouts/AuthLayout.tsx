import { Link, Navigate, Outlet, useLocation } from "react-router-dom";
import { FiCheckSquare, FiCheck } from "react-icons/fi";
import { useAuth } from "../features/auth/useAuth";
import { getReturnPath, getSignInDestination } from "../features/auth/navigation";

export default function AuthLayout() {
  const { user } = useAuth();
  const location = useLocation();
  if (user) return <Navigate to={getSignInDestination(user, getReturnPath(location.state))} replace />;
  return (
    <main className="auth-shell">
      <section className="auth-story" aria-label="Welcome to Task Manager">
        <Link to="/" className="brand"><span className="brand-icon"><FiCheckSquare /></span>Task Manager</Link>
        <div className="auth-story-content">
          <span className="eyebrow">A LITTLE MORE CLARITY</span>
          <h1>Make room for<br />your best work.</h1>
          <p>A calmer place to organize your day, focus on what matters, and keep moving forward.</p>
          <div className="story-card" aria-hidden="true">
            <div className="story-card-heading"><span>One thing at a time</span><span className="story-dot" /></div>
            <div className="story-task"><span className="story-check"><FiCheck /></span><span>Find your focus</span></div>
            <div className="story-task"><span className="story-check"><FiCheck /></span><span>Make a little progress</span></div>
            <div className="story-task"><span className="story-check pending" /><span>See what comes next</span></div>
          </div>
        </div>
        <p className="auth-story-footer">Your space. Your pace.</p>
      </section>
      <section className="auth-form-panel"><div className="auth-form-container"><Outlet /></div></section>
    </main>
  );
}
