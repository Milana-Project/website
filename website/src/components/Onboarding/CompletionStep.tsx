import React from 'react';
import styles from './Onboarding.module.css';
import { Platform } from './OnboardingFlow';

interface CompletionStepProps {
  selectedPlatforms: Platform[];
  onGoToDashboard: () => void;
}

export default function CompletionStep({ 
  selectedPlatforms, 
  onGoToDashboard 
}: CompletionStepProps) {
  
  const getPlatformName = (platform: Platform) => {
    return platform === 'facebook' ? 'فيسبوك' : 'انستغرام';
  };

  const getPlatformIcon = (platform: Platform) => {
    return platform === 'facebook' ? '📘' : '📷';
  };

  return (
    <div className={styles.completionSection}>
      <div className={styles.completionIcon}>
        ✅
      </div>
      <h2 className={styles.completionTitle}>
        تهانينا! تم إعداد تطبيقك بنجاح
      </h2>
      <p className={styles.completionDescription}>
        لقد أكملت بنجاح عملية إعداد تطبيق إدارة وسائل التواصل الاجتماعي. 
        أصبح تطبيقك الآن جاهزاً لإدارة حساباتك بطريقة احترافية ومؤتمتة.
      </p>

      <div className={styles.featuresGrid} style={{ marginBottom: '2rem' }}>
        <div className={styles.featureCard}>
          <div className={styles.featureIcon}>🎯</div>
          <span className={styles.featureText}>
            تم إعداد {selectedPlatforms.length} منصة
          </span>
        </div>
        <div className={styles.featureCard}>
          <div className={styles.featureIcon}>⚡</div>
          <span className={styles.featureText}>
            جميع الميزات مفعلة وجاهزة للاستخدام
          </span>
        </div>
      </div>

      {selectedPlatforms.length > 0 && (
        <div style={{ marginBottom: '2rem' }}>
          <h3 style={{ textAlign: 'center', marginBottom: '1rem', color: '#2d3748' }}>
            المنصات المفعلة:
          </h3>
          <div className={styles.platformSelector} style={{ gap: '1rem' }}>
            {selectedPlatforms.map(platform => (
              <div key={platform} className={`${styles.platformCard} ${styles.selected}`}>
                <div className={`${styles.platformIcon} ${styles[platform]}`}>
                  {getPlatformIcon(platform)}
                </div>
                <h4 className={styles.platformTitle}>
                  {getPlatformName(platform)}
                </h4>
                <p style={{ color: '#48bb78', fontWeight: '600' }}>
                  ✓ مفعل وجاهز للاستخدام
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      <p className={styles.completionDescription}>
        يمكنك الآن الانتقال إلى لوحة التحكم لبدء إدارة حساباتك والاستفادة من جميع الميزات المتقدمة.
      </p>

      <button className={styles.dashboardButton} onClick={onGoToDashboard}>
        انتقل إلى لوحة التحكم
      </button>
    </div>
  );
}