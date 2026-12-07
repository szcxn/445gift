// Corrections reconciled to the original Medicine Gift occurrences. Course excerpts remain in English.
(() => {
  "use strict";

  const reasons = {
    unlisted: ["The recommended initial treatment is missing from the choices.", "العلاج الأول الموصى به غير موجود ضمن الخيارات."],
    unresolved: ["The available findings do not establish a single answer.", "المعطيات المتاحة لا تكفي لترجيح إجابة واحدة."],
    conflict: ["The clinical review and the recorded Gift key lead to different answers.", "الإجابة التي يرجّحها الشرح السريري تختلف عن مفتاح القيفت."],
    uncertain: ["The original bank marks this answer as uncertain or conditional.", "وصف القيفت إجابته بأنها غير مؤكدة أو أنها تعتمد على شرط."],
    steps: ["The source lists more than one key for different steps of the work-up.", "يذكر القيفت إجابتين، وكل واحدة منهما تخص خطوة مختلفة في التشخيص."],
    noKey: ["The original Gift does not record an answer and leaves one choice blank.", "لم يسجّل القيفت إجابة وترك أحد الخيارات فارغًا."],
    alternatives: ["More than one listed choice is medically defensible.", "توجد أكثر من إجابة يمكن تبريرها طبيًا بين الخيارات."]
  };

  const abdomen = {
    sourceId: "1zcAmeRuqg0oMDHYAVgGCED74pLOcCTuJ", title: "Abdominal pain 341 presentation-2026",
    sourceSha256: "2f7a445caa887041d7333f6c7df171c32350afa28432ec6151a144a7ea6340e2", cohortLabel: "MED445 lecturer slides"
  };
  const lung = {
    sourceId: "1gTUqD6FImCfLYnu3XiPHV8eoWx8KImCW", title: "L5 Investigation of Lung Diseases",
    sourceSha256: "7fbabac60b294fd489aa8cf90520e21e4edc9133c2fcbc505047462280b98274", cohortLabel: "Team 445"
  };
  const pneumonia = {
    sourceId: "1kr1q7Co2DCWMAIk35mVunn0zu_4Th36J", title: "L3 Community Acquired Pneumonia (CAP)",
    sourceSha256: "d7b13f42d7697ca2774e83e8e53fc1e87c00ecacfcfc5be4824faa7a6295cb1e", cohortLabel: "Team 445"
  };
  function page(source, number, imageSha256, relation, quote) {
    return {
      ...source, page: number, unit: "page", relation, quote, quoteParts: [quote], verifiedCohort: "MED445",
      url: "https://drive.google.com/file/d/" + source.sourceId + "/view#page=" + number,
      image: "lecture-media/medicine-445/" + source.sourceId + "-" + String(number).padStart(3, "0") + ".jpg",
      imageSha256
    };
  }

  const fixes = [
    {
      ids: ["medicine-final-431-infectious-diseases-q006", "batch-medicine-final-431-p5611-q6"],
      answers: [], grade: [], reason: "unlisted",
      english: "The smear shows ring forms and more than 5% parasitemia. This meets a criterion for severe malaria in a returning traveler. Start IV artesunate promptly regardless of the Plasmodium species, then give a full oral antimalarial course once parasitemia falls to 1% or less and the patient can tolerate oral treatment. None of the listed regimens is the preferred initial treatment.",
      arabic: "أظهرت لطاخة الدم أطوارًا حلقية في أكثر من ٥٪ من كريات الدم الحمراء. تحقق هذه النسبة أحد معايير الملاريا الشديدة لدى هذا المسافر العائد. يبدأ العلاج فورًا بالأرتيسونات الوريدي بصرف النظر عن نوع المتصوّرة. عندما تنخفض نسبة الكريات المصابة إلى ١٪ أو أقل ويستطيع المريض تناول الدواء بالفم، يُعطى دورة علاج فموي كاملة مضادّة للملاريا. لا تتضمن الخيارات العلاج الأول الموصى به.",
      objection: "The Gift marks C, quinine with doxycycline. This oral combination is used in selected cases of uncomplicated malaria.",
      arabicObjection: "اختار القيفت [[C]]، أي الكينين مع الدوكسيسيكلين. يُستخدم هذا المزيج الفموي في بعض حالات الملاريا غير المعقّدة.",
      reference: { title: "CDC · Malaria Treatment Tables, Table 5 (Severe Malaria)", url: "https://www.cdc.gov/malaria/hcp/clinical-guidance/malaria-treatment-tables.html" }
    },
    {
      ids: ["medicine-midterm-441-git-hepatobiliary-q057", "batch-medicine-midterm-441-p1380-q57"],
      answers: ["A"],
      english: "Recurrent attacks of upper abdominal pain suggest a possible biliary cause. The table shows ALT 61 U/L and AST 84 U/L with normal bilirubin. These results do not prove obstruction. Abdominal ultrasound is the best first test among the choices because it can show gallstones and assess the bile ducts.",
      arabic: "تكرار نوبات ألم أعلى البطن يثير احتمال أن يكون مصدر الألم المرارة أو القنوات الصفراوية. يُظهر الجدول ارتفاع [[ALT]] إلى [[61 U/L]] و[[AST]] إلى [[84 U/L]] مع بيليروبين طبيعي. هذه النتائج وحدها لا تثبت انسداد القنوات. أفضل فحص أول من الخيارات هو التصوير بالموجات فوق الصوتية للبحث عن حصوات المرارة وفحص القنوات الصفراوية.",
      reference: { title: "ACR Appropriateness Criteria · Right Upper Quadrant Pain", url: "https://gravitas.acr.org/ACPortal/GetDataForOneTopic?topicId=132" }
    },
    {
      ids: ["medicine-midterm-439-nephrology-q057", "batch-medicine-midterm-439-p2032-q57"],
      answers: ["B"],
      english: "Recurrent right upper abdominal pain with AST 298 IU/L and ALT 150 IU/L raises concern for a bile duct stone. Ultrasound shows sludge without duct dilation, and bilirubin is normal. MRCP can look for a stone missed on ultrasound. The case gives no evidence of cholangitis or a confirmed duct stone that would justify going straight to ERCP.",
      arabic: "تكرار الألم في أعلى يمين البطن مع ارتفاع [[AST]] إلى [[298 IU/L]] و[[ALT]] إلى [[150 IU/L]] يثير احتمال وجود حصاة في القناة الصفراوية. أظهر السونار رواسب صفراوية من دون توسّع القنوات، وكان البيليروبين طبيعيًا. يمكن لتصوير القنوات بالرنين المغناطيسي [[(MRCP)]] كشف حصاة لم تظهر بالسونار. لم يرد في السؤال التهاب بالقنوات أو حصاة مؤكدة تستدعي الانتقال مباشرة إلى التنظير العلاجي [[(ERCP)]].",
      reference: { title: "ASGE · Evaluation and Management of Choledocholithiasis", url: "https://www.asge.org/home/resources/publications/guidelines/asge-guideline-on-the-role-of-endoscopy-in-the-evaluation-and-management-of-choledocholithiasis" }
    },
    {
      ids: ["medicine-midterm-443-git-hepatobiliary-q049", "batch-medicine-midterm-443-p448-q49"],
      originalId: "batch-medicine-midterm-443-p448-q49",
      answers: ["D"], grade: ["D"],
      english: "Pain that improves after defecation and recurs with diarrhea fits irritable bowel syndrome. Two years of symptoms, normal inflammatory tests and no bleeding or weight loss favor IBS over active inflammatory bowel disease. The original Gift places irritable bowel syndrome at D.",
      arabic: "ارتباط الألم بالإسهال وتحسّنه بعد التبرز يرجّحان متلازمة القولون العصبي. استمرار الأعراض سنتين مع فحوص التهاب طبيعية وغياب النزف ونقص الوزن يجعل التهاب الأمعاء النشط أقل احتمالًا. في القيفت الأصلي، القولون العصبي هو الخيار [[D]].",
      evidence: page(abdomen, 51, "e3e04a65f80f9cb3d514b9b9be21b0e978fb7badf53a7e6079947189f11feff3", "teaching",
        "IBS is a functional bowel disorder, characterized by abdominal pain and disordered bowel habit.")
    },
    {
      ids: ["medicine-midterm-436-git-hepatobiliary-q083", "batch-medicine-midterm-436-p3477-q83"],
      originalId: "batch-medicine-midterm-436-p3477-q83",
      answers: ["B"], grade: ["B"],
      english: "Recurrent abdominal pain with bloating, mucus and changing bowel habits supports irritable bowel syndrome. Of the two choices recorded in the Gift, the dietary option fits. Soluble fiber such as psyllium can improve symptoms and can be introduced gradually. Lansoprazole reduces stomach acid and does not address this bowel pattern.",
      arabic: "تكرار ألم البطن مع الانتفاخ والمخاط وتغيّر نمط التبرز يرجّح متلازمة القولون العصبي. من الخيارين الواردين في القيفت، الأنسب هو تعديل الغذاء. الألياف القابلة للذوبان مثل السيليوم قد تخفف الأعراض، ويفضّل زيادتها تدريجيًا. أما اللانسوبرازول فيخفض حموضة المعدة ولا يعالج اضطراب التبرز الموصوف.",
      evidence: page(abdomen, 56, "a88015ef5897af824a5284b232359b7633b110de2bc50e051eca2ae6ff8a33e5", "teaching", "diet or soluble fiber, can improve symptoms in some people."),
      reference: { title: "American College of Gastroenterology · Soluble Fiber for IBS", url: "https://ibstreatment.gi.org/Home/TreatmentCheckList" }
    },
    {
      ids: ["medicine-midterm-438-pulmonary-q018", "batch-medicine-midterm-438-p2208-q18"],
      originalId: "batch-medicine-midterm-438-p2208-q18",
      answers: ["A"], grade: [], reason: "noKey", confidence: "preference",
      english: "Weight loss and upper-lobe collapse in a smoker raise concern for a tumor obstructing a bronchus. If the question asks for the next investigation, chest CT (A) localizes the obstruction and guides sampling. Bronchoscopy (D) can then inspect and biopsy a central lesion. The original does not specify the exact task or supply a key.",
      arabic: "نقص الوزن وانخماص الفص العلوي عند مدخّن يثيران الشك في ورم يسدّ إحدى القصبات. إذا كان المطلوب الفحص التالي، فالتصوير المقطعي للصدر [[(A)]] يحدّد موضع الانسداد ويساعد في اختيار طريقة أخذ العيّنة. بعدها قد يتيح تنظير القصبات [[(D)]] رؤية الآفة المركزية وأخذ خزعة منها. لم يحدّد القيفت المطلوب بدقة ولم يسجّل مفتاحًا.",
      evidence: page(lung, 2, "ee3e78b607673f36180ae7818327c6a99bc6e603d6cf2e2904d423b32367d49b", "background", "Lobar collapse: mucus plugging, tumour, compression by lymph nodes"),
      reference: { title: "NICE NG122 · Lung Cancer Diagnosis and Staging, 1.2.14", url: "https://www.nice.org.uk/guidance/ng122/chapter/Diagnosis-and-staging" }
    },
    {
      ids: ["medicine-midterm-434-pulmonary-q028", "batch-medicine-midterm-434-p4137-q28"],
      originalId: "batch-medicine-midterm-434-p4137-q28",
      answers: ["B"], grade: ["B"],
      english: "This patient with multilobar pneumonia has an oxygen saturation of 80%, a respiratory rate of 35, hypotension, confusion and thrombocytopenia. Several of these findings independently meet criteria for severe pneumonia. Intensive care is the appropriate level of care. The original 434 paper keys B.",
      arabic: "لدى المريضة التهاب رئوي يشمل عدة فصوص، وتشبع الأكسجين [[80%]]، ومعدل التنفس [[35/min]]، مع انخفاض الضغط والتشوش ونقص الصفائح. تجتمع هنا عدة معايير للالتهاب الرئوي الشديد، وتحتاج المريضة إلى مراقبة ودعم في العناية المركزة. هذا هو الخيار [[B]] في قيفت دفعة ٤٣٤.",
      evidence: page(pneumonia, 7, "20462dc0e46f094686eac13ef3b3fcba19ed842427951fc24280c3b5a83390ca", "teaching", "Clinical override: hypoxemia, hypotension, confusion, sepsis and severe-CAP criteria may mandate ICU evaluation at ANY score"),
      reference: { title: "IDSA · Community-Acquired Pneumonia Clinical Pathway, Table 2", url: "https://www.idsociety.org/globalassets/idsa/practice-guidelines/community-acquired-pneumonia-in-adults/cap-clinical-pathway-final-online.pdf" }
    },
    {
      ids: ["medicine-midterm-431-cardiology-q006", "batch-medicine-midterm-431-p4998-q6"],
      originalId: "batch-medicine-midterm-431-p4998-q6",
      answers: ["A"], grade: [], reason: "steps",
      english: "Hypertension at a young age with a murmur between the shoulder blades suggests aortic coarctation. Measuring blood pressure in all four limbs (A) checks for higher pressure in the arms than in the legs. Echocardiography (D) evaluates the narrowing. The Gift mentions both steps and identifies A as the immediate bedside test.",
      arabic: "ارتفاع الضغط في سن مبكرة مع نفخة بين لوحي الكتف يرجّح تضيّق برزخ الأبهر. قياس الضغط في الأطراف الأربعة [[(A)]] يكشف إن كان ضغط الذراعين أعلى من ضغط الساقين. يُستخدم تخطيط صدى القلب [[(D)]] لتقييم التضيّق. يذكر القيفت الخطوتين ويحدّد قياس الضغط بوصفه الفحص الفوري عند السرير."
    },
    {
      ids: ["medicine-midterm-431-git-hepatobiliary-q054", "batch-medicine-midterm-431-p5384-q54"],
      originalId: "batch-medicine-midterm-431-p5384-q54",
      answers: [], grade: [], reason: "unresolved", confidence: "unresolved",
      english: "Sudden leg edema and severe hypertension do not distinguish the listed kidney diseases. A normal creatinine does not exclude glomerular disease. Urinalysis, urine protein and serum albumin would help characterize the presentation. The source tentatively suggests membranous nephropathy (B?) without findings that establish it.",
      arabic: "ظهور وذمة الساقين فجأة مع ارتفاع شديد في الضغط لا يميّز أمراض الكبيبات الواردة في الخيارات. الكرياتينين الطبيعي لا يستبعدها. يفيد تحليل البول وقياس البروتين فيه وألبومين الدم في تحديد نمط الإصابة. ذكر القيفت اعتلال الكلية الغشائي [[(B?)]] على سبيل الاحتمال، والمعطيات غير كافية لتأكيده."
    }
  ];

  const byId = new Map(fixes.flatMap(fix => fix.ids.map(id => [id, fix])));
  const scoring = new Map();
  function score(ids, answers, reason) {
    for (const id of ids) scoring.set(id, { answers, reason });
  }
  // These keys were tentative in the original or clinical context is insufficient in both routes.
  score(["medicine-443-mid-acs-q06", "medicine-midterm-443-pulmonary-q025", "medicine-midterm-443-nephrology-q036",
    "medicine-midterm-443-git-hepatobiliary-q051", "medicine-midterm-437-nephrology-q029",
    "medicine-midterm-436-git-hepatobiliary-q067", "medicine-midterm-436-git-hepatobiliary-q070",
    "medicine-midterm-437-cardiology-q001"], [], "uncertain");
  score(["medicine-443-mid-hf-q15", "medicine-midterm-437-pulmonary-q019", "batch-medicine-midterm-437-p2707-q19"], [], "unresolved");
  // In 436 both B and D say IV PPI for 72 hours. The 435 version has a different D.
  score(["batch-medicine-midterm-436-p3410-q72"], ["B", "D"]);
  // Only an earlier parsing error kept these complete, keyed questions ungraded.
  score(["batch-medicine-midterm-441-p984-q6"], ["A"]);
  score(["batch-medicine-midterm-437-p2832-q34"], ["B"]);
  score(["batch-medicine-midterm-431-p4966-q2"], ["C"]);

  window.GIFT445_REVIEW_MEDICINE_INTEGRITY = bank => {
    const originals = new Map(bank.filter(q => q.subjectId === "medicine" && q.batchOnly).map(q => [q.id, q]));
    return bank.map(question => {
      if (question.subjectId !== "medicine" || !question.medicineReview || !question.giftReview) return question;
      const fix = byId.get(question.id);
      let result = question;
      if (fix) {
        const source = originals.get(fix.originalId);
        const display = source && (source.medicineMidSourceDisplay || source);
        const review = {
          ...question.medicineReview, answers: fix.answers, explanation: fix.english,
          objection: fix.objection || "", confidence: fix.confidence || "supported"
        };
        if (fix.evidence) {
          review.evidence = fix.evidence;
          review.basis = fix.evidence.relation === "background" ? "clinical" : "lecture";
        }
        if (fix.reference) review.references = [fix.reference];
        const sourceFields = display && question.id !== fix.originalId ? {
          stem: display.stem || source.stem, options: display.options || source.options,
          sourceAnswer: Object.hasOwn(display, "sourceAnswer") ? display.sourceAnswer : source.sourceAnswer,
          sourceAnswerNote: source.sourceAnswerNote
        } : {};
        result = {
          ...question, ...sourceFields, medicineReview: review, medicineIntegrityReviewed: true,
          ...(fix.evidence ? { medicineReferenceChecked: true } : {}),
          giftReview: { ...question.giftReview, interpretation: fix.english, possibleAnswers: fix.answers }
        };
      }
      const review = result.medicineReview;
      const gift = result.giftReview;
      let rule = fix?.grade ? { answers: fix.grade, reason: fix.reason } : scoring.get(result.id);
      if (!rule && gift.gradingAnswers.length) {
        if (review.confidence === "unresolved") rule = { answers: [], reason: "unresolved" };
        else if (review.answers?.length && !review.answers.some(answer => gift.gradingAnswers.includes(answer))) rule = { answers: [], reason: "conflict" };
        else if (review.answers?.some(answer => !gift.gradingAnswers.includes(answer))) rule = { answers: [], reason: "alternatives" };
      }
      if (!rule) return result;
      return { ...result, giftReview: { ...gift, gradingAnswers: rule.answers, ungradedReason: rule.reason ? reasons[rule.reason][0] : "" } };
    });
  };

  window.GIFT445_LOCALIZE_MEDICINE_INTEGRITY = () => {
    for (const fix of fixes) {
      for (const id of fix.ids) window.GIFT445_ARABIC_EXPLANATIONS[id] = { english: fix.english, arabic: fix.arabic };
      if (fix.objection) window.GIFT445_ARABIC_OBJECTIONS[fix.objection] = fix.arabicObjection;
    }
    for (const [english, arabic] of Object.values(reasons)) window.GIFT445_ARABIC_UI.set(english, arabic);
  };
})();
