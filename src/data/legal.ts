/** Educational legal content for the Arabic investor experience. Not legal advice. */

export const quota = {
  unitOwnership: 100,
  generalQuota: 49,
};

/** Long-term resident (LTR) research inputs. Detailed thresholds are NOT shown
 *  publicly until verified against the current official BOI requirements. */
export const ltrResearchInternal = {
  category: 'Wealthy Global Citizens',
  globalAssetsUsd: 1_000_000,
  qualifyingInvestmentUsd: 500_000,
  incomeRequirementRemoved: true,
  durationYears: 10,
  source: 'https://ltr.boi.go.th/',
  status: 'unverified-against-current-official-source',
};

export type Faq = { q: string; a: string; qEn: string; aEn: string };

export const faqs: Faq[] = [
  {
    q: 'هل يمكن للأجنبي شراء شقة في تايلاند؟',
    a: 'نعم، يمكن للمشتري الأجنبي المؤهل تملك وحدة سكنية في مشروع مسجّل بنظام الملكية المشتركة (كوندومينيوم)، شريطة توفر الحصة المخصصة للملكية الأجنبية في المشروع واستيفاء الشروط والإجراءات القانونية المطلوبة.',
    qEn: 'Can a foreigner buy an apartment in Thailand?',
    aEn: 'Yes. An eligible foreign buyer may own a unit in a registered condominium project, provided foreign quota is available in that project and the legal conditions and procedures are met.',
  },
  {
    q: 'ماذا تعني نسبة الملكية الأجنبية البالغة 49%؟',
    a: 'تشير النسبة إلى الحد العام لمجموع مساحة الوحدات التي يجوز تملكها من قبل أجانب داخل المشروع الواحد، وليست قيداً على حصة المشتري في وحدته. فالمشتري الأجنبي المؤهل قد يتملك الوحدة بالكامل ما دامت الحصة الأجنبية متاحة.',
    qEn: 'What does the 49% foreign ownership figure mean?',
    aEn: 'It is the general ceiling on the aggregate area of units that may be foreign-owned within a single project. It does not limit a buyer to 49% of their own unit: an eligible foreign buyer may own a unit outright while quota remains available.',
  },
  {
    q: 'هل يمكن تسجيل الوحدة السكنية باسمي؟',
    a: 'قد يكون ذلك ممكناً للمشتري الأجنبي المؤهل عند استيفاء الشروط، ومنها توفر الحصة الأجنبية وتوثيق مصدر الأموال وفق الإجراءات المعمول بها. ويتم التسجيل رسمياً لدى الجهات المختصة، لذا يُنصح بمراجعة مستشار قانوني مستقل.',
    qEn: 'Can the unit be registered in my own name?',
    aEn: 'It may be possible for an eligible foreign buyer who meets the conditions, including available quota and documented source of funds under the applicable procedures. Registration is completed with the competent authorities; independent legal advice is recommended.',
  },
  {
    q: 'هل شراء العقار يمنحني إقامة في تايلاند؟',
    a: 'لا. شراء العقار لا يمنح تلقائياً تأشيرة أو إقامة دائمة. قد تتوفر لبعض الأفراد المؤهلين برامج إقامة طويلة الأمد بشروط خاصة بها، ويجب الرجوع إلى المصدر الرسمي للتحقق من الشروط الحالية.',
    qEn: 'Does buying property give me residence in Thailand?',
    aEn: 'No. Buying property does not automatically grant a visa or permanent residence. Some eligible individuals may qualify for long-term residence programmes under their own conditions; check the official source for current requirements.',
  },
  {
    q: 'ما الفرق بين تملك شقة وتملك منزل مستقل؟',
    a: 'تخضع الوحدات في مشاريع الملكية المشتركة لإطار قانوني يختلف عن إطار تملك الأراضي والمنازل المستقلة. ولذلك فإن تحديد نوع العقار والتحقق من الشروط القانونية المناسبة خطوة أساسية قبل أي قرار.',
    qEn: 'What is the difference between owning an apartment and a detached house?',
    aEn: 'Condominium units fall under a different legal framework from land and detached houses. Identifying the property type and checking the applicable legal conditions is an essential step before any decision.',
  },
  {
    q: 'كيف أتحقق من توفر الحصة المخصصة للأجانب؟',
    a: 'تُراجع الحصة المتاحة في المشروع المعني مباشرة مع المطوّر والجهات المختصة قبل الحجز أو الدفع، إذ تختلف من مشروع إلى آخر وقد تتغير بمرور الوقت.',
    qEn: 'How do I check that foreign quota is available?',
    aEn: 'Confirm the quota for the specific project directly with the developer and the competent authorities before reserving or paying. It differs by project and can change over time.',
  },
  {
    q: 'هل يمكنني الحصول على استشارة باللغة العربية؟',
    a: 'نعم، يمكنك طلب استشارة خاصة لمناقشة احتياجاتك وأسئلتك باللغة العربية. وهي استشارة تعريفية بالخيارات ولا تُعد نصيحة قانونية أو استثمارية.',
    qEn: 'Can I get a consultation in Arabic?',
    aEn: 'Yes. You can request a private consultation to discuss your needs and questions in Arabic. It is an introduction to the options and is not legal or investment advice.',
  },
  {
    q: 'ما الخطوات الأساسية قبل دفع أي مبلغ؟',
    a: 'تحقق من الحصة الأجنبية المتاحة، وراجع العقد وجدول الدفعات والوثائق مع مستشار قانوني مستقل، وتأكد من تسجيل المشروع ومن الجهة التي ستستلم الأموال، ولا تُقدم على أي دفعة قبل فهم جميع الالتزامات.',
    qEn: 'What are the essential steps before paying anything?',
    aEn: 'Verify available foreign quota, review the agreement, payment schedule and documents with independent legal counsel, confirm the project registration and who receives funds, and do not pay before you understand every obligation.',
  },
];

export const buyingSteps = [
  { n: '١', t: 'تحديد احتياجاتك', d: 'حدّد هدفك من الشراء، والموقع المناسب، وتفضيلاتك للعقار.', tEn: 'Define your needs', dEn: 'Clarify personal objectives, suitable location and property preferences.' },
  { n: '٢', t: 'استكشاف الخيارات العقارية', d: 'اطّلع على المشاريع المناسبة والمعلومات المتاحة عنها.', tEn: 'Explore property options', dEn: 'Review appropriate projects and the information available.' },
  { n: '٣', t: 'التحقق من شروط التملك', d: 'راجع الأهلية القانونية وتوفر الحصة الأجنبية عند الاقتضاء.', tEn: 'Verify ownership conditions', dEn: 'Review legal eligibility and foreign quota availability where applicable.' },
  { n: '٤', t: 'مراجعة الوثائق والإجراءات', d: 'استعن بمساعدة مهنية مناسبة في العقود وترتيبات الدفع والوثائق.', tEn: 'Review documents and procedures', dEn: 'Obtain appropriate professional help with agreements, payments and documentation.' },
  { n: '٥', t: 'استكمال إجراءات الشراء', d: 'اتبع الإجراءات المعتمدة لدى المطوّر وإجراءات التسجيل المعمول بها.', tEn: 'Complete the purchase', dEn: 'Follow the developer’s approved process and applicable registration procedures.' },
  { n: '٦', t: 'ما بعد الشراء', d: 'تعرّف على التسليم والإدارة والالتزامات المستمرة ذات الصلة.', tEn: 'After purchase', dEn: 'Understand handover, management and relevant ongoing responsibilities.' },
];
