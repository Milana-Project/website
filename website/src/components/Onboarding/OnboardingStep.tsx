import React from 'react';
import styles from './Onboarding.module.css';

interface OnboardingStepProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  features: string[];
  isActive?: boolean;
  isCompleted?: boolean;
  onNext?: () => void;
  onPrevious?: () => void;
  showNext?: boolean;
  showPrevious?: boolean;
  nextLabel?: string;
  previousLabel?: string;
}

export default function OnboardingStep({
  title,
  description,
  icon,
  features,
  isActive = false,
  isCompleted = false,
  onNext,
  onPrevious,
  showNext = true,
  showPrevious = true,
  nextLabel = "التالي",
  previousLabel = "السابق"
}: OnboardingStepProps) {
  return (
    <div className={`${styles.onboardingStep} ${isActive ? styles.active : ''} ${isCompleted ? styles.completed : ''}`}>
      <div className={styles.stepHeader}>
        <div className={styles.stepIcon}>
          {icon}
        </div>
        <div className={styles.stepContent}>
          <h2 className={styles.stepTitle}>{title}</h2>
          <p className={styles.stepDescription}>{description}</p>
        </div>
      </div>

      <div className={styles.featuresGrid}>
        {features.map((feature, index) => (
          <div key={index} className={styles.featureCard}>
            <div className={styles.featureIcon}>✓</div>
            <span className={styles.featureText}>{feature}</span>
          </div>
        ))}
      </div>

      <div className={styles.stepActions}>
        {showPrevious && (
          <button 
            className={styles.previousButton}
            onClick={onPrevious}
          >
            {previousLabel}
          </button>
        )}
        {showNext && (
          <button 
            className={styles.nextButton}
            onClick={onNext}
          >
            {nextLabel}
          </button>
        )}
      </div>
    </div>
  );
}