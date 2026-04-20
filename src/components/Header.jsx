import ThemeToggle from "./ThemeToggle.jsx";

function Header({ theme, onToggleTheme }) {
  return (
    <header className="app-header">
      <h1 className="app-title">
        Mis <span>Tareas</span>
      </h1>
      <ThemeToggle theme={theme} onToggleTheme={onToggleTheme} />
    </header>
  );
}

export default Header;
