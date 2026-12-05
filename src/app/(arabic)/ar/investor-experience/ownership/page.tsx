import { SubPage } from '@/components/investor/SubPage';
export const metadata = { title: 'شروط تملك الوحدات السكنية' };
export default async function P({ searchParams }: { searchParams: Promise<{ view?: string }> }) {
  const sp = await searchParams;
  return (
    <SubPage view={sp.view === 'management' ? 'management' : 'investor'} path="/ar/investor-experience/ownership" seed={15}
      title="شروط تملك الوحدات السكنية في تايلاند للأجانب"
      lead="دليل مبسّط يشرح الإطار العام لتملك الأجنبي لوحدة سكنية في مشروع كوندومينيوم، وما الذي ينبغي التحقق منه قبل أي التزام."
      leadEn="A plain-language guide to the general framework for foreign ownership of a condominium unit, and what to verify before any commitment."
      blocks={[
        { h: 'من يمكنه التملك؟', p: ['يمكن للمشتري الأجنبي المؤهل تملك وحدة سكنية في مشروع مسجّل بنظام الملكية المشتركة، وفق الشروط القانونية المعمول بها.', 'تُراجع الأهلية الشخصية وطبيعة المشروع معاً، ولا تنطبق القاعدة ذاتها على كل نوع من أنواع العقار.'], en: 'An eligible foreign buyer may own a unit in a registered condominium project under the applicable legal conditions. Eligibility is reviewed together with the nature of the project.' },
        { h: 'ماذا تعني نسبة 49%؟', p: ['هي الحد العام لمجموع مساحة الوحدات في المشروع التي يجوز أن يملكها أجانب، وتُحسب على أساس المساحة الإجمالية وليس بالضرورة عدد الوحدات.', 'لا تعني أن المشتري الأجنبي يملك 49% من وحدته؛ فالمشتري المؤهل قد يتملك وحدته بالكامل ما دامت الحصة الأجنبية متاحة في المشروع.'], en: 'The general ceiling on the aggregate area of foreign-owned units in a project, calculated on total area rather than necessarily unit count. It does not limit a buyer to 49% of their own unit.' },
        { h: 'ما الذي يجب التحقق منه؟', list: ['توفر الحصة الأجنبية المتبقية في المشروع المحدد', 'تسجيل المشروع كمشروع كوندومينيوم ومصدر الأموال وطريقة تحويلها وفق الإجراءات المطلوبة', 'شروط العقد وجدول الدفعات والمستندات مع مستشار قانوني مستقل', 'إجراءات التسجيل لدى الجهات المختصة'], en: 'Verify remaining foreign quota for the specific project; project registration, source and transfer of funds under required procedures; contract terms with independent counsel; and registration with the competent authorities.' },
        { h: 'الوحدات السكنية والأراضي', p: ['تختلف قواعد تملك الأراضي والمنازل المستقلة عن قواعد الوحدات في مشاريع الملكية المشتركة. لا ننصح بأي ترتيبات تهدف إلى الالتفاف على القيود النظامية.'], en: 'Land and detached houses follow different rules. No arrangement designed to circumvent legal restrictions is recommended.' },
      ]}
      sources={<>المراجع: قانون الشقق (الكوندومينيوم) التايلاندي، ومصلحة الأراضي — <a href="https://www.dol.go.th/" target="_blank" rel="noopener noreferrer">dol.go.th</a>. تُراجع المصادر الرسمية قبل أي قرار.</>} />
  );
}
