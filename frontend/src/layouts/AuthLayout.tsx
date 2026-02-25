import { Outlet, Link } from "react-router-dom";

export default function AuthLayout() {
  return (
    <div className="auth">
      <div className="auth__bg" />

      <div className="auth__wrap">
        {/* <div className="auth__brand">
          <Link to="/" className="brand">TRAVEL</Link>
          <span className="muted small">Welcome back 👋</span>
        </div> */}

        <div className="auth__card">
          <Outlet />
        </div>

        {/* <div className="auth__footer muted small">
          <span>© {new Date().getFullYear()} TRAVEL</span>
          <span>•</span>
          <Link to="/terms" className="link">Terms</Link>
          <span>•</span>
          <Link to="/privacy" className="link">Privacy</Link>
        </div> */}
      </div>
    </div>
  );
}
