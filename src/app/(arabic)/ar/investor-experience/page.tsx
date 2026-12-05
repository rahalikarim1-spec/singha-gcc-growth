import { Skyline, Facade } from '@/components/art';
import { Shell, Frame } from '@/components/investor/Shell';
import { SiteNav, SiteFooter } from '@/components/investor/Chrome';
import { Faq, OwnershipViz, ConsultForm } from '@/components/investor/interactive';
import { notes } from '@/data/annotations';
import { buyingSteps } from '@/data/legal';

export const metadata = { title: 'امتلك عنوانك في قلب بانكوك' };

export default async function InvestorPage({ searchParams }: { searchParams: Promise<{ view?: string }> }) {
  const sp = await searchParams;
  const view = sp.view === 'management' ? 'management' : 'investor';
  const base = '/ar/investor-experience';
  const q = view === 'management' ? '?view=management' : '';
  return (
    <Shell initial={view} path={base}>
      <SiteNav home />

      <Frame id="top" note={notes.hero} className="hero-ar">
        <div className="a-hero">
          <div className="a-art"><Skyline seed={11} mood="dusk" towerX={0.26} uid="ah" /></div>
          <div className="a-grain" />
          <div className="a-in">
            <span className="a-eyebrow">بانكوك، تايلاند</span>
            <h1>امتلك عنوانك<br />في قلب بانكوك</h1>
            <p className="a-lede">اكتشف أسلوب حياة راقياً في واحدة من أكثر العواصم الآسيوية حيوية، وتعرّف على فرص التملك العقاري في بانكوك ضمن تجربة تجمع بين الراحة، والرقي، والوضوح.</p>
            <div className="a-actions">
              <a className="a-btn light" href="#project">استكشف المشروع<i /></a>
              <a className="a-btn line" href="#consult">احجز استشارة خاصة<i /></a>
            </div>
            <p className="a-support">معلومات واضحة باللغة العربية، من اكتشاف العقار إلى فهم إجراءات التملك والشراء.</p>
          </div>
          <span className="a-cap">صورة توضيحية</span>
        </div>
      </Frame>

      <Frame id="project" note={notes.project}>
        <div className="a-sec light">
          <div className="a-in a-two">
            <div>
              <span className="a-eyebrow dk">ذا إكسترو · فايا تاي – رانغ نام</span>
              <h2>عنوان يعكس تطلعاتك</h2>
              <p className="a-body">اختيار العقار المناسب يبدأ بفهم الموقع، وأسلوب الحياة، والاحتياجات الشخصية. يقدّم هذا النموذج تجربة استكشاف تساعدك على التعرّف على الخيارات السكنية في بانكوك وطرح الأسئلة المناسبة قبل اتخاذ قرار الشراء.</p>
              <ul className="a-list">
                {[['الموقع', 'افهم الحي ومحيطه وكيف يخدم يومك وتنقلاتك.'], ['مفهوم السكن', 'تعرّف على الفكرة السكنية للمشروع وما يميّزها.'], ['أسلوب الحياة', 'تصوّر إيقاع حياتك في المدينة، لإقامة قصيرة أو طويلة.'], ['احتياجاتك الشخصية', 'ناقش ما يناسبك مع مستشار يتحدث العربية.']].map(([t, d], i) => (
                  <li key={t}><i>0{i + 1}</i><div><b>{t}</b><span>{d}</span></div></li>))}
              </ul>
              <a className="a-link" href="#consult">تواصل مع مستشار يتحدث العربية<i /></a>
              <p className="a-fine">مشروع مرجعي لأغراض العرض التوضيحي. تتوفر التفاصيل المعتمدة عند التواصل.</p>
            </div>
            <figure className="a-fig tall"><Facade seed={5} uid="af" /><figcaption>صورة توضيحية</figcaption></figure>
          </div>
        </div>
      </Frame>

      <Frame id="bangkok" note={notes.bangkok}>
        <div className="a-sec dark cine">
          <div className="a-art dim"><Skyline seed={33} mood="night" towerX={0.7} uid="ab" /></div>
          <div className="a-in">
            <span className="a-eyebrow">لماذا بانكوك</span>
            <h2 className="big">بانكوك... حيث يلتقي أسلوب الحياة العصري بفرص جديدة</h2>
            <p className="a-lede">تجمع بانكوك بين الحياة الحضرية المتطورة، وتنوع الخدمات، والثقافة الغنية، والاتصال بالأسواق الآسيوية. وهي وجهة يمكن استكشافها من زوايا متعددة، سواء للسكن الشخصي، أو لقضاء فترات طويلة، أو لدراسة فرص التملك العقاري الدولي.</p>
            <ul className="a-themes">{['الحياة الحضرية', 'العمارة', 'الاتصال', 'الضيافة', 'التسوق والمطاعم', 'أسلوب الحياة'].map((t, i) => <li key={t}><i>0{i + 1}</i>{t}</li>)}</ul>
          </div>
          <span className="a-cap">صورة توضيحية</span>
        </div>
      </Frame>

      <Frame id="ownership" note={notes.ownership}>
        <div className="a-sec light alt">
          <div className="a-in">
            <span className="a-eyebrow dk">التملك العقاري</span>
            <h2>هل يمكن للأجنبي تملك شقة في تايلاند باسمه؟</h2>
            <p className="a-body wide">يمكن للمشتري الأجنبي المؤهل تملك وحدة سكنية في مشروع خاضع لنظام الملكية المشتركة وفقاً للشروط القانونية المعمول بها، وبشرط توفر الحصة المخصصة للملكية الأجنبية واستيفاء الإجراءات المطلوبة.</p>
            <div className="a-figs">
              <div><b>100%</b><span>ملكية الوحدة السكنية للمشتري المؤهل</span></div>
              <div><b>49%</b><span>الحد العام للحصة الإجمالية للملكية الأجنبية في المشروع</span></div>
            </div>
            <div className="a-two own-two">
              <div className="a-body">
                <p>تشير نسبة 49% إلى الحد العام لمجموع مساحة الوحدات في مشروع الكوندومينيوم الذي يجوز تملكه من قبل أجانب، وليست قاعدة تحدّ كل مشترٍ أجنبي من تملك 49% فقط من وحدته. فالمشتري الأجنبي المؤهل قد يتملك وحدته بالكامل، ما دامت الحصة متاحة.</p>
                <p>في الرسم المجاور نفترض مبنى من 100 وحدة متساوية، فتمثّل 49 وحدة الحصة. الحساب القانوني الفعلي يستند إلى مجموع مساحة الوحدات وليس إلى عددها بالضرورة، ولا يعني الرسم توفر هذه الحصة في ذا إكسترو.</p>
                <a className="a-btn" href={`${base}/ownership${q}`}>تعرّف على شروط التملك<i /></a>
                <p className="a-fine">المراجع: قانون الشقق (الكوندومينيوم) التايلاندي ومعلومات مصلحة الأراضي — <a href="https://www.dol.go.th/" target="_blank" rel="noopener noreferrer">dol.go.th</a>. معلومات تعليمية وليست استشارة قانونية.</p>
              </div>
              <OwnershipViz />
            </div>
          </div>
        </div>
      </Frame>

      <Frame id="land" note={notes.land}>
        <div className="a-sec light tight">
          <div className="a-in a-two">
            <div><span className="a-eyebrow dk">تنبيه مهم</span><h2 className="sm">الفرق بين تملك الوحدات السكنية وتملك الأراضي</h2></div>
            <p className="a-body">تختلف القواعد القانونية المتعلقة بتملك الوحدات السكنية في مشاريع الملكية المشتركة عن القواعد الخاصة بتملك الأراضي والمنازل المستقلة. لذلك من المهم تحديد نوع العقار والتحقق من الشروط القانونية المناسبة قبل اتخاذ قرار الشراء. ننصح دائماً بالاستعانة بمستشار قانوني مستقل.</p>
          </div>
        </div>
      </Frame>

      <Frame id="residency" note={notes.residency}>
        <div className="a-sec dark">
          <div className="a-in a-two">
            <div>
              <span className="a-eyebrow">الإقامة</span>
              <h2>هل تفكر في الإقامة طويلة الأمد في تايلاند؟</h2>
              <p className="a-lede">قد تتوفر لبعض الأفراد المؤهلين خيارات للإقامة طويلة الأمد في تايلاند وفقاً لشروط برامج الإقامة المعمول بها. ولا يؤدي شراء العقار تلقائياً إلى الحصول على تأشيرة أو إقامة دائمة.</p>
              <div className="a-actions"><a className="a-btn light" href={`${base}/residency${q}`}>استكشف خيارات الإقامة<i /></a></div>
            </div>
            <ul className="a-points">
              <li><b>لا تلقائية</b><span>شراء العقار لا يمنح بحد ذاته تأشيرة أو إقامة.</span></li>
              <li><b>شروط خاصة بكل برنامج</b><span>لكل برنامج إقامة شروطه الخاصة وقد تتغير.</span></li>
              <li><b>المصدر الرسمي</b><span>راجع الشروط الحالية على <a href="https://ltr.boi.go.th/" target="_blank" rel="noopener noreferrer">ltr.boi.go.th</a>.</span></li>
            </ul>
          </div>
        </div>
      </Frame>

      <Frame id="process" note={notes.process}>
        <div className="a-sec light">
          <div className="a-in">
            <span className="a-eyebrow dk">خطوات الشراء</span>
            <h2>رحلتك نحو التملك، خطوة بخطوة</h2>
            <ol className="a-steps">{buyingSteps.map((s) => <li key={s.n}><i>{s.n}</i><h3>{s.t}</h3><p>{s.d}</p></li>)}</ol>
            <p className="a-fine">قد تختلف الإجراءات من صفقة إلى أخرى، ولا تُنجز كلها بالضرورة عن بُعد، ولا يوجد ما يضمن التسجيل أو الموافقة.</p>
            <a className="a-link" href={`${base}/buying-process${q}`}>تفاصيل خطوات الشراء<i /></a>
          </div>
        </div>
      </Frame>

      <Frame id="faq" note={notes.faq}>
        <div className="a-sec light alt">
          <div className="a-in a-two faq-two"><div><span className="a-eyebrow dk">أسئلة شائعة</span><h2 className="sm">إجابات واضحة قبل أن تقرر</h2><p className="a-body">معلومات تعليمية مختصرة. لا تُعد استشارة قانونية أو متعلقة بالهجرة.</p></div><Faq /></div>
        </div>
      </Frame>

      <Frame id="consult" note={notes.consult}>
        <div className="a-sec dark consult">
          <div className="a-art dim"><Skyline seed={21} mood="dusk" towerX={0.8} uid="ac" /></div>
          <div className="a-in a-two">
            <div>
              <span className="a-eyebrow">استشارة خاصة</span>
              <h2>خطوتك التالية تبدأ باستشارة خاصة</h2>
              <p className="a-lede">سواء كنت تستكشف فرص السكن في بانكوك أو ترغب في فهم خيارات التملك العقاري، يمكنك مناقشة احتياجاتك واستفساراتك باللغة العربية قبل اتخاذ القرار المناسب لك.</p>
              <p className="a-fine on">تواصل مع مستشار يتحدث العربية. هذا النموذج جزء من عرض توضيحي ولا يرسل بياناتك إلى أي جهة.</p>
            </div>
            <div className="a-card"><ConsultForm /></div>
          </div>
        </div>
      </Frame>

      <SiteFooter />
    </Shell>
  );
}
