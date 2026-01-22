import { formatDate, isToday, getPreviousDay, getNextDay } from '../utils/date';
import styles from './DateSelector.module.css';

export default function DateSelector({ selectedDate, onDateChange }) {
  const goToPrevDay = () => {
    onDateChange(getPreviousDay(selectedDate));
  };

  const goToNextDay = () => {
    const next = getNextDay(selectedDate);
    const today = new Date();
    today.setHours(23, 59, 59, 999);
    if (next <= today) {
      onDateChange(next);
    }
  };

  const isTodaySelected = isToday(selectedDate);

  return (
    <div className={styles.container}>
      <button onClick={goToPrevDay} className={styles.navButton}>
        ◀
      </button>
      <div className={styles.dateDisplay}>
        <span className={styles.calendarIcon}>📅</span>
        {formatDate(selectedDate)}
      </div>
      <button
        onClick={goToNextDay}
        className={`${styles.navButton} ${isTodaySelected ? styles.disabled : ''}`}
        disabled={isTodaySelected}
      >
        ▶
      </button>
    </div>
  );
}
