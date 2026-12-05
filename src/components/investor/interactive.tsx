'use client';
import { useState, type FormEvent } from 'react';
import { faqs } from '@/data/legal';
import { En } from './Shell';

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="faq">
      {faqs.map((f, i) => (
        <div className="faq-i" key={i}>
          <h3><button aria-expanded={open === i} aria-controls={`faq-${i}`} id={`faq-h-${i}`} onClick={() => setOpen(open === i ? null : i)}><span>{f.q}</span><i aria-hidden="true" /></button></h3>
          <div id={`faq-${i}`} role="region" aria-labelledby={`faq-h-${i}`} hidden={open !== i}>
            <p>{f.a}</p>
            <En><strong>{f.qEn}</strong> {f.aEn}</En>
          </div>
        </div>))}
    </div>
  );
}

export function OwnershipViz() {
  const [mode, setMode] = useState<'unit' | 'project'>('project');
  const [picked, setPicked] = useState<Set<number>>(new Set());
  const [msg, setMsg] = useState('');
  const toggle = (i: number) => {
    const n = new Set(picked);
    if (n.has(i)) { n.delete(i); setMsg(''); }
    else if (n.size >= 49) { setMsg('اكتملت الحصة التوضيحية (49 من 100). في الواقع، تتحقق الحصة المتاحة من المطوّر والجهات المختصة.'); return; }
    else { n.add(i); setMsg(''); }
    setPicked(n);
  };
  return (
    <div className="own">
      <div className="own-tabs" role="tablist" aria-label="طريقة العرض">
        <button role="tab" aria-selected={mode === 'unit'} onClick={() => setMode('unit')}>ملكية وحدتك</button>
        <button role="tab" aria-selected={mode === 'project'} onClick={() => setMode('project')}>حصة الملكية الأجنبية في المشروع</button>
      </div>
      {mode === 'unit' ? (
        <div className="own-unit" role="tabpanel">
          <div className="unit-tile"><b>100%</b><span>ملكية الوحدة السكنية للمشتري المؤهل</span></div>
          <p>يمكن للمشتري الأجنبي المؤهل تملك وحدته بالكامل، بشرط توفر الحصة المخصصة للملكية الأجنبية في المشروع واستيفاء الإجراءات المطلوبة.</p>
          <En>An eligible foreign buyer may own an individual unit outright, subject to available quota and the required procedures.</En>
        </div>
      ) : (
        <div role="tabpanel">
          <div className="grid100" aria-label="مبنى توضيحي من 100 وحدة متساوية">
            {Array.from({ length: 100 }, (_, i) => (
              <button key={i} aria-pressed={picked.has(i)} aria-label={`وحدة ${i + 1}`} className={picked.has(i) ? 'on' : ''} onClick={() => toggle(i)} />
            ))}
          </div>
          <div className="own-meter" aria-live="polite"><b>{picked.size}</b><span>/ 49 وحدة من الحصة التوضيحية</span></div>
          <p className="own-hint">{msg || 'اضغط على الوحدات لتجربة كيف تُستهلك الحصة. هذا رسم تعليمي فقط.'}</p>
          <En>Click units to see an illustrative quota being used. Educational only: not the actual quota or availability of any project.</En>
        </div>
      )}
    </div>
  );
}

export function ConsultForm() {
  const [done, setDone] = useState(false);
  const submit = (e: FormEvent) => { e.preventDefault(); setDone(true); };
  if (done) return (
    <div className="done" role="status">
      <span className="done-k">✓</span>
      <h3>تم استلام طلبك في هذه التجربة التوضيحية.</h3>
      <p>لم يتم إرسال أي بيانات إلى أي جهة، ولم يُنشأ أي طلب لدى Singha Estate. هذا النموذج جزء من عرض توضيحي فقط.</p>
      <En>Request received in this demonstration. No data was sent anywhere and Singha Estate has not received a request.</En>
      <button className="a-btn ghost" onClick={() => setDone(false)}>تجربة نموذج جديد<i /></button>
    </div>
  );
  return (
    <form className="cform" onSubmit={submit}>
      <div className="f-row">
        <label>الاسم<input name="name" autoComplete="off" required /></label>
        <label>بلد الإقامة
          <select name="country" defaultValue="" required><option value="" disabled>اختر</option>{['المملكة العربية السعودية', 'الإمارات العربية المتحدة', 'الكويت', 'قطر', 'البحرين', 'سلطنة عُمان', 'أخرى'].map((c) => <option key={c}>{c}</option>)}</select></label>
      </div>
      <div className="f-row">
        <label>نوع العقار الذي تبحث عنه
          <select name="type" defaultValue="" required><option value="" disabled>اختر</option>{['شقة في مشروع سكني', 'وحدة فاخرة', 'لا أعلم بعد'].map((c) => <option key={c}>{c}</option>)}</select></label>
        <label>الهدف من الشراء
          <select name="goal" defaultValue="" required><option value="" disabled>اختر</option>{['سكن شخصي أو عائلي', 'قضاء فترات طويلة', 'تملك عقاري دولي', 'استكشاف الخيارات'].map((c) => <option key={c}>{c}</option>)}</select></label>
      </div>
      <div className="f-row">
        <label>الميزانية التقريبية
          <select name="budget" defaultValue=""><option value="" disabled>اختر</option>{['أقل من 250 ألف دولار', 'من 250 إلى 500 ألف دولار', 'من 500 ألف إلى مليون دولار', 'أكثر من مليون دولار', 'أفضّل مناقشتها لاحقاً'].map((c) => <option key={c}>{c}</option>)}</select></label>
        <label>المدة المتوقعة لاتخاذ القرار
          <select name="timeline" defaultValue=""><option value="" disabled>اختر</option>{['خلال 3 أشهر', 'من 3 إلى 6 أشهر', 'أكثر من 6 أشهر', 'لم أحدد بعد'].map((c) => <option key={c}>{c}</option>)}</select></label>
      </div>
      <div className="f-row">
        <label>وسيلة التواصل المفضلة
          <select name="channel" defaultValue="" required><option value="" disabled>اختر</option>{['البريد الإلكتروني', 'مكالمة هاتفية', 'اجتماع مرئي'].map((c) => <option key={c}>{c}</option>)}</select></label>
        <label>البريد الإلكتروني أو رقم التواصل<input name="contact" autoComplete="off" dir="ltr" style={{ textAlign: 'right' }} required /></label>
      </div>
      <button className="a-btn" type="submit">احجز استشارة خاصة<i /></button>
      <p className="demo-note">نموذج توضيحي: لا يتم إرسال أي بيانات أو حفظها. لا نطلب جوازات سفر أو وثائق هوية أو بيانات مصرفية.</p>
      <En>Demonstration form: nothing is transmitted or stored, and no sensitive documents are requested. Fields mirror the proposed qualification framework.</En>
    </form>
  );
}
