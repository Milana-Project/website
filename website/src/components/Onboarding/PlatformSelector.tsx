import React from 'react';
import styles from './Onboarding.module.css';
import { Platform } from './OnboardingFlow';

interface PlatformSelectorProps {
  selectedPlatforms: Platform[];
  onSelectionChange: (platforms: Platform[]) => void;
  onNext: () => void;
  onPrevious: () => void;
}

export default function PlatformSelector({
  selectedPlatforms,
  onSelectionChange,
  onNext,
  onPrevious
}: PlatformSelectorProps) {
  
  const handlePlatformToggle = (platform: Platform) => {
    const isSelected = selectedPlatforms.includes(platform);
    let newSelection: Platform[];
    
    if (isSelected) {
      newSelection = selectedPlatforms.filter(p => p !== platform);
    } else {
      newSelection = [...selectedPlatforms, platform];
    }
    
    onSelectionChange(newSelection);
  };

  const canProceed = selectedPlatforms.length > 0;

  return (
    <div className={`${styles.onboardingStep} ${styles.active}`}>
      <div className={styles.stepHeader}>
        <div className={styles.stepIcon}>
          🚀
        </div>
        <div className={styles.stepContent}>
          <h2 className={styles.stepTitle}>اختر المنصات التي تريد إدارتها</h2>
          <p className={styles.stepDescription}>
            حدد المنصات التي تريد ربطها وإدارتها من خلال تطبيقنا. يمكنك اختيار منصة واحدة أو كلا المنصتين.
          </p>
        </div>
      </div>

      <div className={styles.platformSelector}>
        <div 
          className={`${styles.platformCard} ${
            selectedPlatforms.includes('facebook') ? styles.selected : ''
          }`}
          onClick={() => handlePlatformToggle('facebook')}
        >
          <div className={`${styles.platformIcon} ${styles.facebook}`}>
            📘
          </div>
          <h3 className={styles.platformTitle}>فيسبوك</h3>
          <p className={styles.platformDescription}>
            أدِر صفحات فيسبوك بطريقة احترافية مع أتمتة شاملة للردود والمحتوى
          </p>
          <div className={styles.platformFeatures}>
            <ul>
              <li>الرد التلقائي على الرسائل</li>
              <li>إدارة التعليقات</li>
              <li>جدولة المنشورات</li>
              <li>متجر فيسبوك</li>
              <li>رسائل تسويقية</li>
            </ul>
          </div>
        </div>

        <div 
          className={`${styles.platformCard} ${
            selectedPlatforms.includes('instagram') ? styles.selected : ''
          }`}
          onClick={() => handlePlatformToggle('instagram')}
        >
          <div className={`${styles.platformIcon} ${styles.instagram}`}>
            📷
          </div>
          <h3 className={styles.platformTitle}>انستغرام</h3>
          <p className={styles.platformDescription}>
            أتمت إدارة حساب انستغرام مع ميزات متقدمة للمحتوى والتفاعل
          </p>
          <div className={styles.platformFeatures}>
            <ul>
              <li>الرد التلقائي على الرسائل المباشرة</li>
              <li>إدارة التعليقات</li>
              <li>جدولة المنشورات والستوريز</li>
              <li>متجر انستغرام</li>
              <li>رسائل تسويقية للمتابعين</li>
            </ul>
          </div>
        </div>
      </div>

      <div className={styles.stepActions}>
        <button 
          className={styles.previousButton}
          onClick={onPrevious}
        >
          السابق
        </button>
        <button 
          className={`${styles.nextButton} ${!canProceed ? styles.disabled : ''}`}
          onClick={onNext}
          disabled={!canProceed}
        >
          التالي {selectedPlatforms.length > 0 && `(${selectedPlatforms.length} منصة مختارة)`}
        </button>
      </div>
    </div>
  );
}