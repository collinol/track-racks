import ExerciseSelector from './ExerciseSelector';
import SetInput from './SetInput';
import styles from './ExerciseRow.module.css';

export default function ExerciseRow({ exercise, exercises, onUpdate, onRemove, onAddExercise }) {
  const addSet = () => {
    onUpdate({
      ...exercise,
      sets: [...exercise.sets, { reps: '', weight: '' }]
    });
  };

  const updateSet = (setIndex, newSet) => {
    const newSets = [...exercise.sets];
    newSets[setIndex] = newSet;
    onUpdate({ ...exercise, sets: newSets });
  };

  const removeSet = (setIndex) => {
    const newSets = exercise.sets.filter((_, i) => i !== setIndex);
    onUpdate({ ...exercise, sets: newSets });
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <ExerciseSelector
          value={exercise.name}
          exercises={exercises}
          onChange={(name) => onUpdate({ ...exercise, name })}
          onAddNew={onAddExercise}
        />
        <button onClick={onRemove} className={styles.removeButton}>
          ✕
        </button>
      </div>

      <div className={styles.setsContainer}>
        <div className={styles.setsRow}>
          {exercise.sets.map((set, setIdx) => (
            <SetInput
              key={setIdx}
              set={set}
              setIndex={setIdx}
              onChange={(newSet) => updateSet(setIdx, newSet)}
              onRemove={() => removeSet(setIdx)}
            />
          ))}
          <button onClick={addSet} className={styles.addSetButton}>
            +
          </button>
        </div>
      </div>
    </div>
  );
}
