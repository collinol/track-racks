import { getDateKey } from '../utils/date';
import ExerciseRow from './ExerciseRow';
import styles from './WorkoutSection.module.css';

export default function WorkoutSection({
  selectedDate,
  workouts,
  setWorkouts,
  allExercises,
  setAllExercises
}) {
  const dateKey = getDateKey(selectedDate);
  const currentWorkout = workouts[dateKey] || [];

  const updateWorkout = (newExercises) => {
    setWorkouts(prev => ({
      ...prev,
      [dateKey]: newExercises
    }));
  };

  const addExercise = () => {
    updateWorkout([
      ...currentWorkout,
      {
        name: '',
        sets: [
          { reps: '', weight: '' },
          { reps: '', weight: '' },
          { reps: '', weight: '' }
        ]
      }
    ]);
  };

  const updateExercise = (index, newExercise) => {
    const newWorkout = [...currentWorkout];
    newWorkout[index] = newExercise;
    updateWorkout(newWorkout);
  };

  const removeExercise = (index) => {
    updateWorkout(currentWorkout.filter((_, i) => i !== index));
  };

  const addNewExerciseToList = (name) => {
    if (!allExercises.includes(name)) {
      setAllExercises([...allExercises, name]);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2 className={styles.title}>TODAY'S WORKOUT</h2>
        <button onClick={addExercise} className={styles.addButton}>
          + ADD
        </button>
      </div>

      {currentWorkout.map((exercise, idx) => (
        <ExerciseRow
          key={idx}
          exercise={exercise}
          exercises={allExercises}
          onUpdate={(updated) => updateExercise(idx, updated)}
          onRemove={() => removeExercise(idx)}
          onAddExercise={addNewExerciseToList}
        />
      ))}

      <button onClick={addExercise} className={styles.addExerciseButton}>
        <span>+</span>
        Add Exercise
      </button>
    </div>
  );
}
