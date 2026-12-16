import "./Header.css";

interface HeaderProps {
  followingCount: number;
}

export function Header({ followingCount }: HeaderProps) {
  return (
    <header className="header">
      <span className="header__logo" aria-hidden="true">
        c
      </span>
      <div>
        <h1 className="header__title">Chirpy</h1>
        <p className="header__tagline">Les idées prennent leur envol.</p>
        <p className="header__following">
          Vous suivez {followingCount} comptes
        </p>
      </div>
    </header>
  );
}
