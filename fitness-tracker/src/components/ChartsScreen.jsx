import { useState, useMemo } from 'react';
import { parseDateKey } from '../utils/date';
import styles from './ChartsScreen.module.css';

export default function ChartsScreen({ workouts, allExercises }) {
  const [selectedExercise, setSelectedExercise] = useState(allExercises[0] || '');
  const [selectedReps, setSelectedReps] = useState('');

  // Get all sessions for the selected exercise
  const sessions = useMemo(() => {
    const result = [];

    Object.entries(workouts).forEach(([dateKey, exercises]) => {
      exercises.forEach(exercise => {
        if (exercise.name === selectedExercise) {
          exercise.sets.forEach(set => {
            if (set.weight && set.reps) {
              const repCount = parseInt(set.reps);
              if (!selectedReps || repCount === parseInt(selectedReps)) {
                result.push({
                  date: dateKey,
                  weight: parseFloat(set.weight),
                  reps: repCount,
                });
              }
            }
          });
        }
      });
    });

    // Sort by date and group by date (take max weight per day)
    const grouped = {};
    result.forEach(r => {
      if (!grouped[r.date] || r.weight > grouped[r.date].weight) {
        grouped[r.date] = r;
      }
    });

    return Object.values(grouped).sort((a, b) => a.date.localeCompare(b.date));
  }, [workouts, selectedExercise, selectedReps]);

  // Get available rep counts for selected exercise
  const availableReps = useMemo(() => {
    const reps = new Set();
    Object.values(workouts).forEach(exercises => {
      exercises.forEach(exercise => {
        if (exercise.name === selectedExercise) {
          exercise.sets.forEach(set => {
            if (set.reps) reps.add(parseInt(set.reps));
          });
        }
      });
    });
    return Array.from(reps).sort((a, b) => a - b);
  }, [workouts, selectedExercise]);

  // Calculate chart dimensions
  const chartHeight = 170;
  const chartWidth = 280;
  const padding = 10;

  const maxWeight = sessions.length > 0 ? Math.max(...sessions.map(s => s.weight)) : 100;
  const minWeight = sessions.length > 0 ? Math.min(...sessions.map(s => s.weight)) : 0;
  const weightRange = maxWeight - minWeight || 1;

  const points = sessions.map((session, i) => ({
    x: padding + (i * (chartWidth - 2 * padding)) / Math.max(sessions.length - 1, 1),
    y: chartHeight - padding - ((session.weight - minWeight) / weightRange) * (chartHeight - 2 * padding),
    ...session
  }));

  const linePath = points.length > 1
    ? `M ${points.map(p => `${p.x} ${p.y}`).join(' L ')}`
    : '';

  const areaPath = points.length > 1
    ? `${linePath} L ${points[points.length - 1].x} ${chartHeight} L ${points[0].x} ${chartHeight} Z`
    : '';

  const currentMax = sessions.length > 0 ? Math.max(...sessions.map(s => s.weight)) : 0;
  const firstWeight = sessions.length > 0 ? sessions[0].weight : 0;
  const progress = currentMax - firstWeight;

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>PROGRESS</h1>
        <p className={styles.subtitle}>Track your gains over time</p>
      </div>

      <div className={styles.filters}>
        <select
          value={selectedExercise}
          onChange={(e) => { setSelectedExercise(e.target.value); setSelectedReps(''); }}
          className={styles.exerciseSelect}
        >
          {allExercises.length === 0 && <option value="">No exercises yet</option>}
          {allExercises.map(ex => (
            <option key={ex} value={ex}>{ex}</option>
          ))}
        </select>
        <select
          value={selectedReps}
          onChange={(e) => setSelectedReps(e.target.value)}
          className={styles.repsSelect}
        >
          <option value="">All reps</option>
          {availableReps.map(rep => (
            <option key={rep} value={rep}>{rep} reps</option>
          ))}
        </select>
      </div>

      <div className={styles.chartCard}>
        <div className={styles.statsRow}>
          <div>
            <p className={styles.statLabel}>Current Max</p>
            <p className={styles.statValue}>
              {currentMax || '--'} <span className={styles.statUnit}>lbs</span>
            </p>
          </div>
          {progress !== 0 && (
            <div className={`${styles.progressBadge} ${progress > 0 ? styles.positive : styles.negative}`}>
              {progress > 0 ? '↑' : '↓'} {Math.abs(progress)} lbs
            </div>
          )}
        </div>

        {sessions.length === 0 ? (
          <div className={styles.emptyChart}>
            No data yet. Log some workouts!
          </div>
        ) : (
          <div className={styles.chartContainer}>
            <div className={styles.yAxis}>
              <span>{Math.round(maxWeight)}</span>
              <span>{Math.round((maxWeight + minWeight) / 2)}</span>
              <span>{Math.round(minWeight)}</span>
            </div>

            <div className={styles.chart}>
              <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} preserveAspectRatio="none">
                <defs>
                  <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#ff6b35" />
                    <stop offset="100%" stopColor="#f7c59f" />
                  </linearGradient>
                  <linearGradient id="areaGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="rgba(255,107,53,0.3)" />
                    <stop offset="100%" stopColor="rgba(255,107,53,0)" />
                  </linearGradient>
                </defs>
                {areaPath && <path d={areaPath} fill="url(#areaGradient)" />}
                {linePath && <path d={linePath} fill="none" stroke="url(#lineGradient)" strokeWidth="3" strokeLinecap="round" />}
                {points.map((point, i) => (
                  <circle key={i} cx={point.x} cy={point.y} r="5" fill="#0a0a0a" stroke="#ff6b35" strokeWidth="2" />
                ))}
              </svg>
            </div>

            <div className={styles.xAxis}>
              {sessions.slice(0, 7).map((s, i) => {
                const { monthName, day } = parseDateKey(s.date);
                return <span key={i}>{monthName} {day}</span>;
              })}
            </div>
          </div>
        )}
      </div>

      <div className={styles.recentSection}>
        <h3 className={styles.recentTitle}>RECENT SESSIONS</h3>

        {sessions.slice().reverse().slice(0, 5).map((session, i) => {
          const { monthName, day } = parseDateKey(session.date);
          const prevSession = sessions.slice().reverse()[i + 1];
          const change = prevSession ? session.weight - prevSession.weight : 0;

          return (
            <div key={i} className={styles.sessionCard}>
              <div>
                <p className={styles.sessionDate}>{monthName} {day}</p>
                <p className={styles.sessionReps}>{session.reps} reps</p>
              </div>
              <div className={styles.sessionRight}>
                <p className={styles.sessionWeight}>{session.weight} lbs</p>
                {change !== 0 && (
                  <p className={`${styles.sessionChange} ${change > 0 ? styles.positive : styles.negative}`}>
                    {change > 0 ? '+' : ''}{change} lbs
                  </p>
                )}
              </div>
            </div>
          );
        })}

        {sessions.length === 0 && (
          <div className={styles.emptySessions}>
            No sessions recorded yet
          </div>
        )}
      </div>
    </div>
  );
}
