import React from 'react';
import styles from './Onboarding.module.css';

interface WelcomeStepProps {
  onNext: () => void;
}

export default function WelcomeStep({ onNext }: WelcomeStepProps) {
  return (
    <div className={styles.welcomeSection}>
      <div className={styles.welcomeIcon}>
        🎉
      </div>
      <h2 className={styles.welcomeTitle}>
        مرحباً بك في تطبيق إدارة وسائل التواصل الاجتماعي
      </h2>
      <p className={styles.welcomeDescription}>
        نحن سعداء لانضمامك إلينا! سنقوم بإرشادك خلال خطوات بسيطة لإعداد تطبيقك 
        وتخصيص الميزات التي تحتاجها لإدارة حساباتك على فيسبوك وانستغرام بطريقة احترافية.
      </p>
      <p className={styles.welcomeDescription}>
        <strong>ما ستحصل عليه:</strong>
      </p>
      <div className={styles.featuresGrid} style={{ marginBottom: '2rem' }}>
        <div className={styles.featureCard}>
          <div className={styles.featureIcon}>🤖</div>
          <span className={styles.featureText}>أتمتة شاملة للردود والتفاعل</span>
        </div>
        <div className={styles.featureCard}>
          <div className={styles.featureIcon}>📅</div>
          <span className={styles.featureText}>جدولة احترافية للمحتوى</span>
        </div>
        <div className={styles.featureCard}>
          <div className={styles.featureIcon}>🛍️</div>
          <span className={styles.featureText}>متجر متكامل للمنصات</span>
        </div>
        <div className={styles.featureCard}>
          <div className={styles.featureIcon}>📊</div>
          <span className={styles.featureText}>تحليلات وتقارير مفصلة</span>
        </div>
      </div>
      <button className={styles.startButton} onClick={onNext}>
        ابدأ الإعداد الآن
      </button>
    </div>
  );
}