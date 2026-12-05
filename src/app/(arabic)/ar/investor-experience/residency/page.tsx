import { SubPage } from '@/components/investor/SubPage';
export const metadata = { title: 'الإقامة طويلة الأمد' };
export default async function P({ searchParams }: { searchParams: Promise<{ view?: string }> }) {
  const sp = await searchParams;
  return (
    <SubPage view={sp.view === 'management' ? 'management' : 'investor'} path="/ar/investor-experience/residency" seed={16}
      title="الإقامة طويلة الأمد في تايلاند: ما الذي يجب أن تعرفه"
      lead="نظرة تعليمية على برامج الإقامة طويلة الأمد، مع توجيه إلى المصدر الرسمي للتحقق من الشروط الحالية."
      leadEn="An educational overview of long-term residence programmes, pointing to the official source for current conditions."
      blocks={[
        { h: 'الملكية والإقامة أمران مختلفان', p: ['شراء العقار لا يمنح تلقائياً تأشيرة أو إقامة دائمة، ولا ينبغي افتراض أن شراء وحدة معيّنة يؤهل صاحبها لأي برنامج إقامة.'], en: 'Owning property is separate from residence. Buying a unit does not automatically grant a visa or permanent residence.' },
        { h: 'برنامج الإقامة طويلة الأمد', p: ['تتيح تايلاند، عبر مجلس الاستثمار (BOI)، برنامجاً للإقامة طويلة الأمد لفئات مؤهلة، ويتضمن فئات متعددة لكل منها معاييرها. وقد تشمل الاستثمارات المؤهلة بعض أنواع العقار وفق الشروط الحالية للبرنامج.', 'تتغير الشروط والحدود المالية بين وقت وآخر، لذلك لا نعرض أرقاماً تفصيلية هنا، ونحيلك إلى المصدر الرسمي للاطلاع على المتطلبات المحدّثة.'], en: 'Thailand’s BOI offers a long-term resident programme for qualifying categories, each with its own criteria; eligible investment may include certain property under current conditions. Thresholds change, so no detailed figures are shown until verified against the official source.' },
        { h: 'قبل أن تقرر', list: ['راجع الشروط الحالية على الموقع الرسمي للبرنامج', 'استشر مختصاً مستقلاً في شؤون الهجرة والإقامة', 'لا تبنِ قرار الشراء على افتراض الحصول على إقامة'], en: 'Check current conditions on the official site; consult an independent immigration specialist; do not base a purchase on an assumption of residence.' },
      ]}
      sources={<>المصدر الرسمي: <a href="https://ltr.boi.go.th/" target="_blank" rel="noopener noreferrer">ltr.boi.go.th</a></>} />
  );
}
