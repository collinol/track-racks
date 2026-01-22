import { useState, useEffect } from 'react';
import { Storage, STORAGE_KEYS } from './utils/storage';
import DateSelector from './components/DateSelector';
import GarminStats from './components/GarminStats';
import WorkoutSection from './components/WorkoutSection';
import ChartsScreen from './components/ChartsScreen';
import SettingsScreen from './components/SettingsScreen';
import BottomNav from './components/BottomNav';
import './App.css';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('log');
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [garminData, setGarminData] = useState(() =>
    Storage.get(STORAGE_KEYS.GARMIN_DATA, {})
  );
  const [workouts, setWorkouts] = useState(() =>
    Storage.get(STORAGE_KEYS.WORKOUTS, {})
  );
  const [allExercises, setAllExercises] = useState(() =>
    Storage.get(STORAGE_KEYS.EXERCISES, [])
  );

  // Persist data to localStorage
  useEffect(() => {
    Storage.set(STORAGE_KEYS.GARMIN_DATA, garminData);
  }, [garminData]);

  useEffect(() => {
    Storage.set(STORAGE_KEYS.WORKOUTS, workouts);
  }, [workouts]);

  useEffect(() => {
    Storage.set(STORAGE_KEYS.EXERCISES, allExercises);
  }, [allExercises]);

  const navigateToSettings = () => setCurrentScreen('settings');

  return (
    <div className="app">
      {currentScreen === 'log' && (
        <div className="log-screen">
          {/* Header */}
          <header className="header">
            <div className="header-row">
              <h1 className="app-title">Track Racks</h1>
              <button
                onClick={() => setCurrentScreen('charts')}
                className="charts-button"
                aria-label="View Charts"
              >
                📊
              </button>
            </div>

            <DateSelector
              selectedDate={selectedDate}
              onDateChange={setSelectedDate}
            />
          </header>

          <GarminStats
            selectedDate={selectedDate}
            garminData={garminData}
            onEditClick={navigateToSettings}
          />

          <WorkoutSection
            selectedDate={selectedDate}
            workouts={workouts}
            setWorkouts={setWorkouts}
            allExercises={allExercises}
            setAllExercises={setAllExercises}
          />
        </div>
      )}

      {currentScreen === 'charts' && (
        <ChartsScreen
          workouts={workouts}
          allExercises={allExercises}
        />
      )}

      {currentScreen === 'settings' && (
        <SettingsScreen
          selectedDate={selectedDate}
          garminData={garminData}
          setGarminData={setGarminData}
        />
      )}

      <BottomNav
        currentScreen={currentScreen}
        onNavigate={setCurrentScreen}
      />
    </div>
  );
}
