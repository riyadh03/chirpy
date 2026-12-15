import "./Header.css";

export function Header() {
  return (
    <header className="header">
      <span className="header__logo" aria-hidden="true">
        c
      </span>
      <div>
        <h1 className="header__title">Chirpy</h1>
        <p className="header__tagline">Les idées prennent leur envol.</p>
      </div>
    </header>
  );
}
