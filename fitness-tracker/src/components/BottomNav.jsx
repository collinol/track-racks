import styles from './BottomNav.module.css';

const NAV_ITEMS = [
  { id: 'log', icon: '🏠', label: 'Log' },
  { id: 'charts', icon: '📊', label: 'Charts' },
  { id: 'settings', icon: '⚙️', label: 'Settings' },
];

export default function BottomNav({ currentScreen, onNavigate }) {
  return (
    <nav className={styles.nav}>
      {NAV_ITEMS.map((item) => (
        <button
          key={item.id}
          onClick={() => onNavigate(item.id)}
          className={`${styles.navButton} ${currentScreen === item.id ? styles.active : ''}`}
        >
          <span className={styles.icon}>{item.icon}</span>
          <span className={styles.label}>{item.label}</span>
        </button>
      ))}
    </nav>
  );
}
