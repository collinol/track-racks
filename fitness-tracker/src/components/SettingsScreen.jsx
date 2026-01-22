import { useState, useEffect } from 'react';
import { getDateKey, formatDate } from '../utils/date';
import styles from './SettingsScreen.module.css';

export default function SettingsScreen({ selectedDate, garminData, setGarminData }) {
  const dateKey = getDateKey(selectedDate);
  const currentData = garminData[dateKey] || {};

  const [formData, setFormData] = useState({
    restingHr: currentData.restingHr || '',
    hrv: currentData.hrv || '',
    sleep: currentData.sleep || '',
    bodyBattery: currentData.bodyBattery || '',
  });

  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const data = garminData[dateKey] || {};
    setFormData({
      restingHr: data.restingHr || '',
      hrv: data.hrv || '',
      sleep: data.sleep || '',
      bodyBattery: data.bodyBattery || '',
    });
    setSaved(false);
  }, [dateKey, garminData]);

  const handleSave = () => {
    const cleanData = {};
    if (formData.restingHr) cleanData.restingHr = parseFloat(formData.restingHr);
    if (formData.hrv) cleanData.hrv = parseFloat(formData.hrv);
    if (formData.sleep) cleanData.sleep = parseFloat(formData.sleep);
    if (formData.bodyBattery) cleanData.bodyBattery = parseFloat(formData.bodyBattery);

    setGarminData(prev => ({
      ...prev,
      [dateKey]: cleanData
    }));

    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setSaved(false);
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>SETTINGS</h1>
        <p className={styles.subtitle}>Enter your Garmin health data</p>
      </div>

      <div className={styles.formCard}>
        <div className={styles.formHeader}>
          <div className={styles.garminIcon}>G</div>
          <span className={styles.formTitle}>
            GARMIN DATA FOR {formatDate(selectedDate).toUpperCase()}
          </span>
        </div>

        <label className={styles.inputLabel}>
          <span className={styles.labelIcon}>❤️</span> Resting Heart Rate (bpm)
          <input
            type="number"
            value={formData.restingHr}
            onChange={(e) => handleInputChange('restingHr', e.target.value)}
            placeholder="e.g., 58"
            className={styles.input}
          />
        </label>

        <label className={styles.inputLabel}>
          <span className={styles.labelIcon}>📈</span> Heart Rate Variability (ms)
          <input
            type="number"
            value={formData.hrv}
            onChange={(e) => handleInputChange('hrv', e.target.value)}
            placeholder="e.g., 42"
            className={styles.input}
          />
        </label>

        <label className={styles.inputLabel}>
          <span className={styles.labelIcon}>😴</span> Sleep Duration (hours)
          <input
            type="number"
            step="0.1"
            value={formData.sleep}
            onChange={(e) => handleInputChange('sleep', e.target.value)}
            placeholder="e.g., 7.5"
            className={styles.input}
          />
        </label>

        <label className={styles.inputLabel}>
          <span className={styles.labelIcon}>🔋</span> Body Battery (%)
          <input
            type="number"
            value={formData.bodyBattery}
            onChange={(e) => handleInputChange('bodyBattery', e.target.value)}
            placeholder="e.g., 78"
            className={styles.input}
          />
        </label>

        <button
          onClick={handleSave}
          className={`${styles.saveButton} ${saved ? styles.saved : ''}`}
        >
          {saved ? 'SAVED ✓' : 'SAVE DATA'}
        </button>
      </div>

      <div className={styles.aboutCard}>
        <h3 className={styles.aboutTitle}>ABOUT</h3>
        <p className={styles.aboutText}>
          Track Racks is a fitness tracking app that stores all your data locally on your device.
          Enter your Garmin health metrics manually to track trends over time.
        </p>
        <p className={styles.aboutNote}>
          Data is saved to your browser's local storage.
        </p>
      </div>
    </div>
  );
}
