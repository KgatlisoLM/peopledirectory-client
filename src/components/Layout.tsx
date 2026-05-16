import { Link, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export function Layout() {
  const { isAuthenticated, logout, email } = useAuth();

  return (
    <>
      <nav className="nav">
        <Link to="/">People Directory</Link>
        <div className="nav-links">
          <Link to="/">Client Search</Link>
          <Link to="/admin/people">Admin</Link>
          {isAuthenticated ? (
            <>
              <span>{email}</span>
              <button onClick={logout}>Logout</button>
            </>
          ) : (
            <Link to="/admin/login">Login</Link>
          )}
        </div>
      </nav>
      <main className="container">
        <Outlet />
      </main>
    </>
  );
}
