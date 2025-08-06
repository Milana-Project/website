import React from 'react';
import Layout from '@theme/Layout';
import OnboardingFlow from '@site/src/components/Onboarding/OnboardingFlow';

export default function OnboardingPage() {
  return (
    <Layout
      title="إعداد التطبيق"
      description="إعداد تطبيق إدارة وسائل التواصل الاجتماعي - فيسبوك وانستغرام"
    >
      <OnboardingFlow />
    </Layout>
  );
}