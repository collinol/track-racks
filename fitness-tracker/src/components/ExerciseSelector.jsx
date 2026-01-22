import { useState, useRef, useEffect } from 'react';
import styles from './ExerciseSelector.module.css';

export default function ExerciseSelector({ value, exercises, onChange, onAddNew }) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const inputRef = useRef(null);
  const containerRef = useRef(null);

  const filteredExercises = exercises.filter(ex =>
    ex.toLowerCase().includes(search.toLowerCase())
  );

  const handleSelect = (exercise) => {
    onChange(exercise);
    setSearch('');
    setIsOpen(false);
  };

  const handleAddNew = () => {
    if (search.trim()) {
      onAddNew(search.trim());
      handleSelect(search.trim());
    }
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
        setSearch('');
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  // Focus input when opening
  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  return (
    <div className={styles.container} ref={containerRef}>
      <div
        onClick={() => setIsOpen(true)}
        className={styles.trigger}
      >
        <span>{value || 'Select Exercise'}</span>
        <span className={styles.arrow}>▼</span>
      </div>

      {isOpen && (
        <div className={styles.dropdown}>
          <input
            ref={inputRef}
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search or type new..."
            className={styles.searchInput}
          />

          <div className={styles.optionsList}>
            {filteredExercises.map((ex, i) => (
              <div
                key={i}
                onClick={() => handleSelect(ex)}
                className={styles.option}
              >
                {ex}
              </div>
            ))}

            {search && !filteredExercises.includes(search) && (
              <div
                onClick={handleAddNew}
                className={styles.addNewOption}
              >
                <span>+</span> Add "{search}"
              </div>
            )}

            {filteredExercises.length === 0 && !search && (
              <div className={styles.emptyMessage}>
                Type to add a new exercise
              </div>
            )}
          </div>

          <div
            onClick={() => { setIsOpen(false); setSearch(''); }}
            className={styles.closeButton}
          >
            Close
          </div>
        </div>
      )}
    </div>
  );
}
