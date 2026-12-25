import { NavLink } from 'react-router';
import { useTheme } from '../theme';

export function Header() {
  const { theme, toggle } = useTheme();

  return (
    <header className="header">
      <h1>Мои задачи</h1>
      <nav className="nav">
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            isActive ? 'nav-link nav-link--active' : 'nav-link'
          }
        >
          Задачи
        </NavLink>
        <NavLink
          to="/settings"
          className={({ isActive }) =>
            isActive ? 'nav-link nav-link--active' : 'nav-link'
          }
        >
          Настройки
        </NavLink>
      </nav>
      <button type="button" onClick={toggle}>
        Тема: {theme === 'light' ? 'светлая' : 'тёмная'}
      </button>
    </header>
  );
}
