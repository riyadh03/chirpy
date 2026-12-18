import { NavLink } from "react-router";
import { useAuth } from "../context/AuthContext";
import "./Header.css";

export function Header() {
  const { user, logout } = useAuth();

  return (
    <header className="header">
      <NavLink
        to="/feed"
        className={({ isActive }) =>
          isActive ? "header__logo active" : "header__logo"
        }
        aria-label="Chirpy, accueil"
      >
        c
      </NavLink>
      <div>
        <h1 className="header__title">Chirpy</h1>
        <p className="header__tagline">Les idées prennent leur envol.</p>
      </div>
      <nav className="header__nav" aria-label="Navigation principale">
        {user ? (
          <>
            <NavLink
              to={`/profile/${user.username}`}
              className={({ isActive }) =>
                isActive ? "header__link active" : "header__link"
              }
            >
              @{user.username}
            </NavLink>
            <button
              type="button"
              className="btn btn--outline btn--sm"
              onClick={logout}
            >
              Déconnexion
            </button>
          </>
        ) : (
          <NavLink
            to="/login"
            className={({ isActive }) =>
              isActive ? "header__link active" : "header__link"
            }
          >
            Connexion
          </NavLink>
        )}
      </nav>
    </header>
  );
}
