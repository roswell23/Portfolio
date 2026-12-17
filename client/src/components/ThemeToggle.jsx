import { Moon, Sun } from 'lucide-react';
import { DARK_THEME } from '../hooks/useTheme';

/**
 * Accessible Light/Dark theme toggle button with minimum 44x44px touch target.
 */
function ThemeToggle({ theme, onToggle, className = '' }) {
  const isDark = theme === DARK_THEME;
  const label = isDark ? 'Switch to light theme' : 'Switch to dark theme';
  const classes = className ? `theme-toggle ${className}` : 'theme-toggle';

  return (
    <button
      type="button"
      className={classes}
      onClick={onToggle}
      aria-label={label}
      aria-pressed={isDark}
      title={label}
    >
      {isDark ? (
        <Sun size={18} strokeWidth={1.75} aria-hidden="true" />
      ) : (
        <Moon size={18} strokeWidth={1.75} aria-hidden="true" />
      )}
    </button>
  );
}

export default ThemeToggle;
