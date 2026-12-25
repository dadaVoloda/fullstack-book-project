import { useTheme } from '../theme';

export function Header() {
  const { theme, toggle } = useTheme();

  return (
    <header className="header">
      <h1>Мои задачи</h1>
      <button type="button" onClick={toggle}>
        Тема: {theme === 'light' ? 'светлая' : 'тёмная'}
      </button>
    </header>
  );
}
