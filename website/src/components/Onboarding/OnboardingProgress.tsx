import React from 'react';
import styles from './Onboarding.module.css';

interface OnboardingProgressProps {
  currentStep: number;
  totalSteps: number;
  stepLabels: string[];
}

export default function OnboardingProgress({ 
  currentStep, 
  totalSteps, 
  stepLabels 
}: OnboardingProgressProps) {
  return (
    <div className={styles.progressContainer}>
      <div className={styles.progressHeader}>
        <h3 className={styles.progressTitle}>خطوات الإعداد</h3>
        <span className={styles.progressCounter}>
          {currentStep} من {totalSteps}
        </span>
      </div>
      
      <div className={styles.progressBar}>
        <div 
          className={styles.progressFill}
          style={{ width: `${(currentStep / totalSteps) * 100}%` }}
        />
      </div>

      <div className={styles.stepIndicators}>
        {stepLabels.map((label, index) => (
          <div 
            key={index}
            className={`${styles.stepIndicator} ${
              index < currentStep ? styles.completed : 
              index === currentStep - 1 ? styles.active : ''
            }`}
          >
            <div className={styles.stepNumber}>
              {index < currentStep ? '✓' : index + 1}
            </div>
            <span className={styles.stepLabel}>{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}