import { getDateKey, getPreviousDay, formatDate } from '../utils/date';
import styles from './GarminStats.module.css';

export default function GarminStats({ selectedDate, garminData, onEditClick }) {
  const dateKey = getDateKey(selectedDate);
  const currentData = garminData[dateKey] || {};

  // Find previous day's data for comparison
  const prevDateKey = getDateKey(getPreviousDay(selectedDate));
  const prevData = garminData[prevDateKey] || {};

  const calculateChange = (current, previous) => {
    if (!current || !previous) return null;
    return Math.round(((current - previous) / previous) * 100);
  };

  const stats = [
    {
      label: 'Resting HR',
      value: currentData.restingHr || '--',
      unit: 'bpm',
      change: calculateChange(currentData.restingHr, prevData.restingHr),
      icon: '❤️',
      invertColor: true // Lower is better
    },
    {
      label: 'HRV',
      value: currentData.hrv || '--',
      unit: 'ms',
      change: calculateChange(currentData.hrv, prevData.hrv),
      icon: '📈',
      invertColor: false // Higher is better
    },
    {
      label: 'Sleep',
      value: currentData.sleep || '--',
      unit: 'hrs',
      change: calculateChange(currentData.sleep, prevData.sleep),
      icon: '😴',
      invertColor: false
    },
    {
      label: 'Body Battery',
      value: currentData.bodyBattery || '--',
      unit: '%',
      change: calculateChange(currentData.bodyBattery, prevData.bodyBattery),
      icon: '🔋',
      invertColor: false
    },
  ];

  const hasData = Object.keys(currentData).length > 0;

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.titleRow}>
          <div className={styles.garminIcon}>G</div>
          <span className={styles.title}>GARMIN STATS</span>
        </div>
        <button onClick={onEditClick} className={styles.editButton}>
          Edit
        </button>
      </div>

      {!hasData ? (
        <div className={styles.emptyState}>
          No health data recorded for this day.
          <br />
          <button onClick={onEditClick} className={styles.addDataButton}>
            Add Data
          </button>
        </div>
      ) : (
        <div className={styles.statsGrid}>
          {stats.map((stat, i) => {
            const isPositiveChange = stat.change > 0;
            const isGoodChange = stat.invertColor ? !isPositiveChange : isPositiveChange;

            return (
              <div key={i} className={styles.statCard}>
                <div className={styles.statLabel}>
                  <span>{stat.icon}</span> {stat.label}
                </div>
                <div className={styles.statValue}>
                  <span className={styles.value}>{stat.value}</span>
                  <span className={styles.unit}>{stat.unit}</span>
                </div>
                {stat.change !== null && (
                  <div className={`${styles.change} ${isGoodChange ? styles.positive : styles.negative}`}>
                    {isPositiveChange ? '▲' : '▼'} {Math.abs(stat.change)}%
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
