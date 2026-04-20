function ThemeToggle({ theme, onToggleTheme }) {
  const esOscuro = theme === "dark";

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={onToggleTheme}
      aria-label={
        esOscuro ? "Cambiar a modo claro" : "Cambiar a modo oscuro"
      }
      title={esOscuro ? "Modo claro" : "Modo oscuro"}
    >
      {esOscuro ? "☀️" : "🌙"}
    </button>
  );
}

export default ThemeToggle;
