# Onboarding Flow Components

هذا دليل شامل لمكونات تدفق الإعداد الأولي (Onboarding Flow) لتطبيق إدارة وسائل التواصل الاجتماعي.

## نظرة عامة

تم تصميم هذا النظام لتوفير تجربة إعداد سلسة وتفاعلية للمستخدمين الجدد، مع دعم كامل للغة العربية وتخطيط RTL.

## الميزات الرئيسية

### 📱 المنصات المدعومة
- **فيسبوك**: إدارة شاملة لصفحات فيسبوك
- **انستغرام**: إدارة متقدمة لحسابات انستغرام

### 🎯 ميزات فيسبوك
- الرد التلقائي على الرسائل والتعليقات
- رسائل خاصة مخصصة لكل عميل
- الرد التلقائي على الكلمات المفتاحية
- رسائل تسويقية يومية لعملاء الصفحة
- متجر فيسبوك المتكامل
- جدولة احترافية للمنشورات
- تفعيل الرد التلقائي على المنشورات المجدولة

### 📸 ميزات انستغرام
- الرد التلقائي على الرسائل المباشرة والتعليقات
- رسائل خاصة مخصصة لكل متابع
- الرد التلقائي على الكلمات المفتاحية في التعليقات
- رسائل تسويقية يومية للمتابعين
- متجر انستغرام المتكامل
- جدولة احترافية للمنشورات والستوريز
- تفعيل الرد التلقائي على المحتوى المجدول

## هيكل المكونات

### المكونات الأساسية

#### 1. `OnboardingFlow` (المكون الرئيسي)
المكون الرئيسي الذي يدير حالة التدفق والتنقل بين الخطوات.

```tsx
import { OnboardingFlow } from '@site/src/components/Onboarding';

<OnboardingFlow />
```

#### 2. `OnboardingStep` (خطوة الإعداد)
مكون قابل لإعادة الاستخدام لعرض ميزات كل منصة.

```tsx
<OnboardingStep
  title="عنوان الخطوة"
  description="وصف الخطوة"
  icon="📘"
  features={['ميزة 1', 'ميزة 2']}
  isActive={true}
  onNext={handleNext}
  onPrevious={handlePrevious}
/>
```

#### 3. `OnboardingProgress` (مؤشر التقدم)
يعرض التقدم المحرز في عملية الإعداد.

```tsx
<OnboardingProgress
  currentStep={2}
  totalSteps={5}
  stepLabels={['خطوة 1', 'خطوة 2', 'خطوة 3']}
/>
```

#### 4. `PlatformSelector` (محدد المنصات)
يسمح للمستخدم باختيار المنصات التي يريد إدارتها.

```tsx
<PlatformSelector
  selectedPlatforms={['facebook']}
  onSelectionChange={handlePlatformChange}
  onNext={handleNext}
  onPrevious={handlePrevious}
/>
```

#### 5. `WelcomeStep` (خطوة الترحيب)
الخطوة الأولى التي ترحب بالمستخدم وتقدم نظرة عامة.

```tsx
<WelcomeStep onNext={handleNext} />
```

#### 6. `CompletionStep` (خطوة الإنجاز)
الخطوة الأخيرة التي تهنئ المستخدم وتوفر خيارات المتابعة.

```tsx
<CompletionStep
  selectedPlatforms={['facebook', 'instagram']}
  onGoToDashboard={handleDashboardNavigation}
/>
```

## الاستخدام

### التشغيل السريع

1. **استيراد المكون الرئيسي:**
```tsx
import { OnboardingFlow } from '@site/src/components/Onboarding';
```

2. **إضافة المكون إلى الصفحة:**
```tsx
export default function OnboardingPage() {
  return (
    <Layout title="إعداد التطبيق">
      <OnboardingFlow />
    </Layout>
  );
}
```

3. **الوصول إلى الصفحة:**
```
/onboarding
```

### التخصيص

#### تخصيص الميزات
يمكن تعديل قوائم الميزات في `OnboardingFlow.tsx`:

```tsx
const FACEBOOK_FEATURES = [
  'الرد التلقائي على الرسائل والتعليقات',
  'رسائل خاصة مخصصة لكل عميل',
  // إضافة المزيد من الميزات...
];

const INSTAGRAM_FEATURES = [
  'الرد التلقائي على الرسائل المباشرة والتعليقات',
  'رسائل خاصة مخصصة لكل متابع',
  // إضافة المزيد من الميزات...
];
```

#### تخصيص الأنماط
جميع الأنماط موجودة في `Onboarding.module.css` ويمكن تخصيصها:

```css
.onboardingContainer {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
  direction: rtl;
  text-align: right;
}
```

#### إضافة خطوات جديدة
1. إضافة تسمية الخطوة إلى `STEP_LABELS`
2. إضافة حالة جديدة في `renderCurrentStep()`
3. تحديث `totalSteps` إذا لزم الأمر

## الدعم والتوافق

### المتصفحات المدعومة
- Chrome 60+
- Firefox 60+
- Safari 12+
- Edge 79+

### الأجهزة المدعومة
- أجهزة سطح المكتب
- الأجهزة اللوحية
- الهواتف الذكية

### دعم اللغة العربية
- تخطيط RTL كامل
- خطوط عربية محسنة
- نصوص باللغة العربية

## الملفات المطلوبة

```
src/components/Onboarding/
├── OnboardingFlow.tsx          # المكون الرئيسي
├── OnboardingStep.tsx          # مكون الخطوة
├── OnboardingProgress.tsx      # مؤشر التقدم
├── PlatformSelector.tsx        # محدد المنصات
├── WelcomeStep.tsx            # خطوة الترحيب
├── CompletionStep.tsx         # خطوة الإنجاز
├── Onboarding.module.css      # ملف الأنماط
├── index.ts                   # ملف التصدير
└── README.md                  # هذا الملف
```

## أمثلة للاستخدام

### مثال شامل
```tsx
import React from 'react';
import Layout from '@theme/Layout';
import { OnboardingFlow } from '@site/src/components/Onboarding';

export default function MyOnboardingPage() {
  return (
    <Layout
      title="إعداد التطبيق"
      description="إعداد تطبيق إدارة وسائل التواصل الاجتماعي"
    >
      <OnboardingFlow />
    </Layout>
  );
}
```

### استخدام مكونات منفردة
```tsx
import { OnboardingStep, Platform } from '@site/src/components/Onboarding';

function CustomStep() {
  const features = ['ميزة مخصصة 1', 'ميزة مخصصة 2'];
  
  return (
    <OnboardingStep
      title="خطوة مخصصة"
      description="وصف مخصص للخطوة"
      icon="🎯"
      features={features}
      isActive={true}
      onNext={() => console.log('التالي')}
      onPrevious={() => console.log('السابق')}
    />
  );
}
```

## الأحداث والـ Callbacks

### أحداث التنقل
- `onNext()`: الانتقال للخطوة التالية
- `onPrevious()`: العودة للخطوة السابقة
- `onSelectionChange(platforms)`: تغيير اختيار المنصات
- `onGoToDashboard()`: الانتقال للوحة التحكم

### حالة التطبيق
```tsx
interface OnboardingState {
  currentStep: number;           // الخطوة الحالية
  selectedPlatforms: Platform[]; // المنصات المختارة
  completedSteps: number[];      // الخطوات المكتملة
}
```

## نصائح للتطوير

1. **الاختبار**: تأكد من اختبار التدفق على جميع الأجهزة
2. **الأداء**: استخدم `React.memo` للمكونات الثقيلة
3. **إمكانية الوصول**: تأكد من دعم قارئ الشاشة
4. **التجربة**: اختبر التدفق مع مستخدمين حقيقيين

## الترخيص

هذا المشروع مرخص تحت رخصة MIT - راجع ملف LICENSE للتفاصيل.