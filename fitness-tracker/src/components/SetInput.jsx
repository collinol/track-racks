import styles from './SetInput.module.css';

export default function SetInput({ set, setIndex, onChange, onRemove }) {
  return (
    <div className={styles.container}>
      {setIndex > 0 && (
        <button onClick={onRemove} className={styles.removeButton}>
          ×
        </button>
      )}

      <div className={styles.setLabel}>SET {setIndex + 1}</div>

      <input
        type="number"
        value={set.weight || ''}
        onChange={(e) => onChange({ ...set, weight: e.target.value })}
        placeholder="0"
        className={styles.weightInput}
      />
      <div className={styles.unit}>lbs</div>

      <div className={styles.divider} />

      <input
        type="number"
        value={set.reps || ''}
        onChange={(e) => onChange({ ...set, reps: e.target.value })}
        placeholder="0"
        className={styles.repsInput}
      />
      <div className={styles.unit}>reps</div>
    </div>
  );
}
