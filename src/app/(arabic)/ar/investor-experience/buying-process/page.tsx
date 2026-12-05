import { SubPage } from '@/components/investor/SubPage';
import { buyingSteps } from '@/data/legal';
export const metadata = { title: 'خطوات شراء عقار في بانكوك' };
export default async function P({ searchParams }: { searchParams: Promise<{ view?: string }> }) {
  const sp = await searchParams;
  return (
    <SubPage view={sp.view === 'management' ? 'management' : 'investor'} path="/ar/investor-experience/buying-process" seed={17}
      title="رحلتك نحو التملك، خطوة بخطوة"
      lead="تسلسل عام للخطوات التي يمر بها المشتري الدولي. قد تختلف الإجراءات من صفقة إلى أخرى."
      leadEn="A general sequence of the steps an international buyer goes through. Procedures vary between transactions."
      steps={buyingSteps}
      blocks={[{ h: 'ملاحظات مهمة', list: ['لا تتشابه الإجراءات في جميع الصفقات', 'لا تُنجز كل الخطوات بالضرورة عن بُعد', 'لا يوجد ضمان للتسجيل أو الموافقة', 'لا تدفع أي مبلغ قبل مراجعة العقد والالتزامات مع مستشار قانوني مستقل'], en: 'Procedures differ; not everything can be done remotely; registration and approval are not guaranteed; do not pay before reviewing the contract with independent counsel.' }]} />
  );
}
