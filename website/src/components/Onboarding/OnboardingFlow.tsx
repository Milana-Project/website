import React, { useState } from 'react';
import OnboardingStep from './OnboardingStep';
import OnboardingProgress from './OnboardingProgress';
import PlatformSelector from './PlatformSelector';
import WelcomeStep from './WelcomeStep';
import CompletionStep from './CompletionStep';
import styles from './Onboarding.module.css';

export type Platform = 'facebook' | 'instagram';

export interface OnboardingState {
  currentStep: number;
  selectedPlatforms: Platform[];
  completedSteps: number[];
}

const STEP_LABELS = [
  'مرحباً بك',
  'اختيار المنصات',
  'ميزات فيسبوك',
  'ميزات انستغرام',
  'اكتمال الإعداد'
];

const FACEBOOK_FEATURES = [
  'الرد التلقائي على الرسائل والتعليقات',
  'رسائل خاصة مخصصة لكل عميل',
  'الرد التلقائي على الكلمات المفتاحية',
  'رسائل تسويقية يومية لعملاء الصفحة',
  'متجر فيسبوك المتكامل',
  'جدولة احترافية للمنشورات',
  'تفعيل الرد التلقائي على المنشورات المجدولة'
];

const INSTAGRAM_FEATURES = [
  'الرد التلقائي على الرسائل المباشرة والتعليقات',
  'رسائل خاصة مخصصة لكل متابع',
  'الرد التلقائي على الكلمات المفتاحية في التعليقات',
  'رسائل تسويقية يومية للمتابعين',
  'متجر انستغرام المتكامل',
  'جدولة احترافية للمنشورات والستوريز',
  'تفعيل الرد التلقائي على المحتوى المجدول'
];

export default function OnboardingFlow() {
  const [state, setState] = useState<OnboardingState>({
    currentStep: 1,
    selectedPlatforms: [],
    completedSteps: []
  });

  const totalSteps = STEP_LABELS.length;

  const handleNext = () => {
    setState(prev => {
      const newCompletedSteps = [...prev.completedSteps];
      if (!newCompletedSteps.includes(prev.currentStep)) {
        newCompletedSteps.push(prev.currentStep);
      }
      
      return {
        ...prev,
        currentStep: Math.min(prev.currentStep + 1, totalSteps),
        completedSteps: newCompletedSteps
      };
    });
  };

  const handlePrevious = () => {
    setState(prev => ({
      ...prev,
      currentStep: Math.max(prev.currentStep - 1, 1)
    }));
  };

  const handlePlatformSelection = (platforms: Platform[]) => {
    setState(prev => ({
      ...prev,
      selectedPlatforms: platforms
    }));
  };

  const goToStep = (step: number) => {
    setState(prev => ({
      ...prev,
      currentStep: step
    }));
  };

  const renderCurrentStep = () => {
    switch (state.currentStep) {
      case 1:
        return (
          <WelcomeStep 
            onNext={handleNext}
          />
        );
      
      case 2:
        return (
          <PlatformSelector
            selectedPlatforms={state.selectedPlatforms}
            onSelectionChange={handlePlatformSelection}
            onNext={handleNext}
            onPrevious={handlePrevious}
          />
        );
      
      case 3:
        if (!state.selectedPlatforms.includes('facebook')) {
          // Skip Facebook step if not selected
          setTimeout(() => handleNext(), 0);
          return null;
        }
        return (
          <OnboardingStep
            title="ميزات وخدمات فيسبوك"
            description="استكشف جميع الميزات القوية التي يوفرها تطبيقنا لإدارة صفحات فيسبوك بطريقة احترافية"
            icon="📘"
            features={FACEBOOK_FEATURES}
            isActive={true}
            onNext={handleNext}
            onPrevious={handlePrevious}
          />
        );
      
      case 4:
        if (!state.selectedPlatforms.includes('instagram')) {
          // Skip Instagram step if not selected
          setTimeout(() => handleNext(), 0);
          return null;
        }
        return (
          <OnboardingStep
            title="ميزات وخدمات انستغرام"
            description="اكتشف كيف يمكن لتطبيقنا أن يساعدك في إدارة حساب انستغرام بكفاءة عالية وأتمتة شاملة"
            icon="📷"
            features={INSTAGRAM_FEATURES}
            isActive={true}
            onNext={handleNext}
            onPrevious={handlePrevious}
          />
        );
      
      case 5:
        return (
          <CompletionStep
            selectedPlatforms={state.selectedPlatforms}
            onGoToDashboard={() => {
              // Navigate to dashboard
              window.location.href = '/dashboard';
            }}
          />
        );
      
      default:
        return null;
    }
  };

  return (
    <div className={styles.onboardingContainer}>
      <div className={styles.onboardingHeader}>
        <h1 className={styles.onboardingTitle}>
          إعداد تطبيق إدارة وسائل التواصل الاجتماعي
        </h1>
        <p className={styles.onboardingSubtitle}>
          دعنا نساعدك في إعداد تطبيقك للحصول على أفضل تجربة في إدارة حساباتك على فيسبوك وانستغرام
        </p>
      </div>

      {state.currentStep > 1 && state.currentStep < totalSteps && (
        <OnboardingProgress
          currentStep={state.currentStep}
          totalSteps={totalSteps}
          stepLabels={STEP_LABELS}
        />
      )}

      {renderCurrentStep()}
    </div>
  );
}