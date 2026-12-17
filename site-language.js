(() => {
  const arabic = window.GIFT445_ARABIC_UI;
  const preferencesKey = "gift445-language";
  const isolate = text => "\u2066" + text + "\u2069";
  const lectureTitles = new Set([
    ...(typeof QUESTION_BANK === "undefined" ? [] : QUESTION_BANK.flatMap(question =>
      [question.lecture, ...(question.informaticsLectures || []), ...(question.communitySeminars || [])])),
    ...["MEDICINE", "SURGERY", "COMMUNITY", "INFORMATICS", "RESEARCH", "RADIOLOGY"].flatMap(subject =>
      (window[`GIFT445_${subject}_CATALOG`] || []).flatMap(group => group.lectures)),
    ...(window.GIFT445_SURGERY_COURSE_CATALOG || []).flatMap(group => group.lectures),
    ...Object.values(window.GIFT445_COMMUNITY_LECTURE_LABELS || {}),
    ...Object.values(window.GIFT445_RESEARCH_LECTURE_LABELS || {})
  ].filter(Boolean));
  const subjectNames = new Set(typeof SUBJECTS === "undefined" ? [] : SUBJECTS.map(subject => subject.name));

  function translateTopic(topic) {
    const translated = translate(topic);
    return translated === topic ? isolate(topic) : translated;
  }

  const patterns = [
    [/^Mock ([1-5])$/, (_, n) => `تجريبي ${"٠١٢٣٤٥"[n]}`],
    [/^(\d+) Gift \+ (\d+) practice$/, (_, gift, practice) => `${gift} من القيفت و${practice} للتدريب`],
    [/^(\d+) questions?$/, (_, count) => `عدد الأسئلة: ${count}`],
    [/^(\d+) of (\d+) source questions$/, (_, current, total) => `${current} من أصل ${total} سؤالًا`],
    [/^(\d+) source entries$/, (_, count) => `عدد الأسئلة في المصدر: ${count}`],
    [/^(\d+) original entries$/, (_, count) => `عدد الأسئلة في القيفت الأصلي: ${count}`],
    [/^(\d+) Gift (Midterm|Final)$/, (_, count, exam) => `من قيفت ${translate(exam)}: ${count}`],
    [/^Repeated question · Batches: ([\d, ]+)$/, (_, batches) => `تكرّر في دفعات ${batches.split(", ").join("، ")}`],
    [/^Repeated question · Batch: (\d+)$/, (_, batch) => `تكرّر في قيفت دفعة ${batch}`],
    [/^(\d+) unique questions$/, (_, count) => `عدد الأسئلة المختلفة: ${count}`],
    [/^(Question|Entry) (\d+) of (\d+)$/, (_, type, index, total) => `${type === "Entry" ? "البند" : "السؤال"} ${index} من ${total}`],
    [/^(\d+) of (\d+)$/, (_, index, total) => `${index} من ${total}`],
    [/^(\d+) answered$/, (_, count) => `تمت الإجابة: ${count}`],
    [/^(\d+) (?:batch and assessment sets)$/, (_, count) => `عدد الاختبارات: ${count}`],
    [/^(\d+) lectures$/, (_, count) => `عدد المحاضرات: ${count}`],
    [/^(\d+) blocks$/, (_, count) => `عدد الوحدات: ${count}`],
    [/^(\d+) lectures selected$/, (_, count) => `المحاضرات المختارة: ${count}`],
    [/^(\d+) questions? selected$/, (_, count) => `الأسئلة المختارة: ${count}`],
    [/^(\d+) questions? for practice$/, (_, count) => `عدد أسئلة التدريب: ${count}`],
    [/^(\d+) questions? in one sequence$/, (_, count) => `${count} سؤالًا في اختبار واحد`],
    [/^Choose from (\d+) lectures$/, (_, count) => `اختر من بين ${count} محاضرة`],
    [/^(\d+) to practice$/, (_, count) => `تحتاج تدريب: ${count}`],
    [/^(\d+) mastered$/, (_, count) => `تم إتقانها: ${count}`],
    [/^(\d+) missed$/, (_, count) => `أُجيب عنها خطأ ${count} مرة`],
    [/^Page (\d+) of (\d+)$/, (_, page, total) => `صفحة ${page} من ${total}`],
    [/^(\d+) of (\d+) scored questions correct\. (.+)$/, (_, correct, scored, note) => `${correct} إجابة صحيحة من أصل ${scored} سؤالًا محسوبًا. ${translate(note)}`],
    [/^Batch (\d+)$/, (_, batch) => `دفعة ${batch}`],
    [/^PDF page (\d+)$/, (_, page) => `صفحة ${page} من الملف`],
    [/^p\. (\d+(?:–\d+)?)$/, (_, page) => `ص. ${isolate(page)}`],
    [/^Q(\d+)$/, (_, question) => `السؤال ${question}`],
    [/^Slide (\d+)$/, (_, page) => `سلايد ${page}`],
    [/^Results from the original question · Table (\d+)$/, (_, table) => `النتائج كما وردت في السؤال · الجدول ${table}`],
    [/^All (.+?) (?:Study )?Questions$/, (_, topic) => `كل أسئلة ${translateTopic(topic)}`],
    [/^Test all (.+) questions$/, (_, topic) => `اختبار كل أسئلة ${translateTopic(topic)}`],
    [/^Mix (.+) Lectures$/, (_, topic) => `اجمع محاضرات ${translateTopic(topic)}`],
    [/^(.+) Lecture Mix$/, (_, topic) => `اختبار من عدة محاضرات · ${translateTopic(topic)}`],
    [/^(.+) review$/, (_, subject) => `مراجعة ${isolate(subject)}`],
    [/^Open (Medicine|Surgery|Community Medicine|Informatics|Research|Radiology)$/, (_, subject) => `افتح مادة ${isolate(subject)}`],
    [/^Open question image (\d+) at full size$/, (_, number) => `فتح صورة السؤال ${number} بالحجم الكامل`],
    [/^Open answer illustration (\d+) at full size$/, (_, number) => `فتح رسم الإجابة ${number} بالحجم الكامل`],
    [/^Question image (\d+)$/, (_, number) => `صورة السؤال ${number}`],
    [/^Answer illustration (\d+)$/, (_, number) => `رسم الإجابة ${number}`],
    [/^Open choice (.+) image( \d+)? ↗$/, (_, choice, number) => `فتح صورة الخيار ${isolate(choice)}${number || ""} ↗`],
    [/^Choice (.+) image (\d+)$/, (_, choice, number) => `الصورة ${number} للخيار ${isolate(choice)}`],
    [/^(.+) \((\d+) to practice\)$/, (_, topic, count) => `${translateTopic(topic)} (${count} تحتاج تدريب)`],
  ];
  const translate = value => {
    if (lectureTitles.has(value)) return value;
    if (arabic.has(value)) return arabic.get(value);
    for (const [pattern, render] of patterns) {
      const match = value.match(pattern);
      if (match) return render(...match);
    }
    const prefix = value.match(/^(Gift answer|Q Bank answer|Gift key|Reference answer|Reviewed answer|Suggested answer|Not scored|Most to review):\s*(.*)$/s);
    if (prefix) {
      const labels = {
        "Gift answer": "إجابة القيفت", "Q Bank answer": "إجابة بنك الأسئلة", "Gift key": "مفتاح القيفت",
        "Reference answer": "الإجابة المرجعية", "Reviewed answer": "الإجابة بعد المراجعة",
        "Suggested answer": "الإجابة المقترحة", "Not scored": "خارج الدرجة",
        "Most to review": "أكثر موضوع يحتاج مراجعة",
      };
      const [, label, content] = prefix;
      // Answer choices keep their English wording and order, even when a choice matches a UI label.
      const isAnswerValue = /answer$|key$/.test(label) && content !== "Not provided";
      const localized = isAnswerValue ? content : translate(content);
      return `${labels[label]}:${content ? " " + (localized === content ? isolate(content) : localized) : ""}`;
    }
    if (value.startsWith("· ")) {
      const rest = value.slice(2);
      const converted = translate(rest);
      return converted === rest ? value : "· " + converted;
    }
    const parts = value.split(" · ");
    if (parts.length > 1) {
      const translated = parts.map(translate);
      if (translated.some((part, index) => part !== parts[index])) {
        return translated.map((part, index) => part === parts[index] ? isolate(part) : part).join(" · ");
      }
    }
    return value;
  };

  let language = "en";
  window.GIFT445_LANGUAGE = { text: value => language === "ar" ? translate(value) : value };
  if (typeof document === "undefined") return;

  const root = document.documentElement;
  const switcher = document.getElementById("site-language");
  if (!switcher) return;
  const page = document.querySelector("main.page");
  const title = document.title;
  const translations = window.GIFT445_ARABIC_EXPLANATIONS || {};
  const objections = new Map(Object.entries(window.GIFT445_ARABIC_OBJECTIONS || {}));
  const translationsBySource = new Map();
  for (const entry of Object.values(translations)) {
    const existing = translationsBySource.get(entry.english);
    translationsBySource.set(entry.english, existing === undefined || existing === entry.arabic ? entry.arabic : null);
  }
  const referenceSelector = "[data-reference-content]";
  const originals = new WeakMap();
  const explanationViews = new WeakMap();
  const originalLocale = new WeakMap();

  // Limit localization to UI text. Never scan stems, options, lab results, or lecture quotations.
  const uiSelectors = [
    ".brand-copy > span", "#save-status", ".hero-copy h1", ".hero-copy .intro", ".hero-point",
    ".section-heading h2", ".section-heading p", ".subject-card h3", ".subject-card p", ".card-footer > span:first-child",
    ".resume-copy > *", ".resume-copy .last-route", ".resume-actions button", ".workspace-label", ".workspace-head h2",
    ".workspace-path > span", ".workspace-path button", ".workspace > .source-note", ".route-section-head > *", ".route-card > strong",
    ".route-card > span", ".batch-toggle-copy > *", ".lecture-mix-group h3", ".lecture-mix-option strong",
    ".lecture-mix-option small", ".lecture-mix-summary > *", ".empty-state strong", ".empty-state p",
    ".quiz-progress", ".quiz-progress strong", ".text-button", ".primary-button",
    ".question-meta > span", ".repeat-note",
    ".question-table-note", ".question-source-table caption", ".question-image-link span", ".radiology-choice-links a",
    ".medicine-feedback .source-note",
    ".review-opinion > strong",
    ".mistakes-panel-copy > *", ".mistakes-filters label", ".mistakes-filters option",
    ".mistakes-note", ".mistakes-weak-topic", ".mistakes-weak-topic strong", ".mistakes-item-copy p",
    ".mistakes-empty", ".mistake-practice-feedback", ".quiz-result h3", ".quiz-result dt",
    ".footer-brand > span", ".footer-credit", ".footer-contact",
  ].join(", ");

  const attributeSelectors = [
    ".subject-card", "#theme-toggle", ".hero-points", "#mistakes-panel", ".workspace-path",
    ".close-button", ".quiz-result", ".question-image-link", ".radiology-choice-image",
    ".question-images img", "[data-retry-id]", ".donation-section", ".donation-card",
  ].join(", ");

  function localizeProperty(node, property, current, write) {
    const fields = originals.get(node) || {};
    const old = fields[property];
    const original = old?.display === current ? old.original : current;
    const clean = original.trim();
    const converted = language === "ar" ? translate(clean) : clean;
    const display = converted === clean ? original : original.replace(clean, converted);
    fields[property] = { original, display };
    originals.set(node, fields);
    if (display !== current) write(display);
    return display !== original;
  }

  function localizeUi() {
    for (const element of page.querySelectorAll(uiSelectors)) {
      if (element.closest(referenceSelector)) continue;
      const name = element.textContent.trim();
      if (lectureTitles.has(name) || subjectNames.has(name)) {
        element.lang = "en";
        element.dir = "ltr";
        continue;
      }
      let changed = false;
      for (const node of element.childNodes) {
        if (node.nodeType !== Node.TEXT_NODE || !node.data.trim()) continue;
        if (localizeProperty(node, "text", node.data, value => { node.data = value; })) changed = true;
      }
      if (changed) {
        if (!originalLocale.has(element)) {
          originalLocale.set(element, { lang: element.getAttribute("lang"), dir: element.getAttribute("dir") });
          element.setAttribute("data-site-ui-ar", "");
          element.lang = "ar";
          element.dir = "rtl";
        }
      } else if (originalLocale.has(element)) {
        for (const [name, value] of Object.entries(originalLocale.get(element))) {
          if (value === null) element.removeAttribute(name);
          else element.setAttribute(name, value);
        }
        originalLocale.delete(element);
        element.removeAttribute("data-site-ui-ar");
      }
    }
    for (const element of page.querySelectorAll(attributeSelectors)) {
      if (element.closest(referenceSelector)) continue;
      for (const name of ["aria-label", "alt"]) {
        const value = element.getAttribute(name);
        if (value) localizeProperty(element, name, value, text => element.setAttribute(name, text));
      }
    }
  }

  const answerParts = new WeakMap();
  function localizeAnswerLabels() {
    for (const element of page.querySelectorAll(".answer-summary, .medicine-objection > strong")) {
      const saved = answerParts.get(element);
      if (saved && element.firstChild === saved.label) {
        if (language === "ar") continue;
        element.textContent = saved.original;
        element.classList.remove("bilingual-answer");
        answerParts.delete(element);
      }
      if (language !== "ar" || element.childElementCount) continue;
      const original = element.textContent;
      const match = /^(Gift answer|Q Bank answer|Gift key|Reference answer|Reviewed answer|Suggested answer):\s*(.*)$/s.exec(original);
      if (!match) continue;
      // The legacy key line appends a grading status. Separate only a known UI suffix.
      const suffix = / · (used for bank-based practice|not scored|needs review|reference answer only)$/.exec(match[2]);
      const value = suffix ? match[2].slice(0, suffix.index) : match[2];
      const label = document.createElement("span");
      label.lang = "ar";
      label.dir = "rtl";
      label.textContent = translate(match[1] + ":");
      const answer = document.createElement("bdi");
      const unavailable = value === "Not provided";
      answer.lang = unavailable ? "ar" : "en";
      answer.dir = unavailable ? "rtl" : "ltr";
      answer.textContent = unavailable ? translate(value) : value;
      element.classList.add("bilingual-answer");
      element.replaceChildren(label, " ", answer);
      if (suffix) {
        const status = document.createElement("small");
        status.lang = "ar";
        status.dir = "rtl";
        status.textContent = translate(suffix[1]);
        element.append(" ", status);
      }
      answerParts.set(element, { original, label });
    }
  }

  function addMedicalText(parent, text) {
    // Only author-marked Latin spans are isolated. All content is inserted as text.
    for (const [index, part] of text.split(/\[\[([^\[\]]+)\]\]/g).entries()) {
      if (index % 2 === 0) parent.append(part);
      else {
        const inline = document.createElement("bdi");
        inline.lang = "en";
        inline.dir = "ltr";
        inline.textContent = part;
        parent.append(inline);
      }
    }
  }

  function localizeExplanations() {
    for (const original of page.querySelectorAll("[data-medical-explanation]")) {
      let view = explanationViews.get(original);
      if (!view && language === "ar") {
        const question = original.closest("[data-question-card]");
        const entry = translations[question?.dataset.questionCard];
        const english = original.lastChild?.textContent.trim();
        // Reuse a translation only when the complete authored explanation matches.
        const role = original.dataset.medicalExplanation;
        const primary = role !== "objection";
        const translatedExplanation = entry?.english === english ? entry?.arabic : translationsBySource.get(english);
        const arabicText = primary ? translatedExplanation : objections.get(english);
        if (!primary && !arabicText) continue;
        const pending = role === "pending";
        view = document.createElement("p");
        view.lang = "ar";
        view.dir = "rtl";
        view.className = !arabicText ? "source-note" : primary ? "medicine-explanation medical-ar-copy" : "medical-ar-copy";
        if (arabicText) {
          if (primary) {
            const heading = document.createElement("strong");
            heading.textContent = "الشرح";
            view.append(heading, " ");
          }
          addMedicalText(view, arabicText);
        } else {
          view.textContent = pending ? "شرح هذا السؤال غير متاح حاليًا." : "يتوفّر هذا الشرح بالإنجليزية حاليًا.";
        }
        original.before(view);
        explanationViews.set(original, view);
        if (arabicText || pending) original.classList.add("has-arabic-explanation");
      }
      if (view) view.hidden = language !== "ar";
    }
  }

  // The surrounding app replaces sections as users navigate. Localize those sections in place,
  // without calling the quiz renderer or touching saved answers, filters, or open disclosures.
  const observer = new MutationObserver(refresh);
  function refresh() {
    observer.disconnect();
    localizeUi();
    localizeAnswerLabels();
    localizeExplanations();
    if (language === "ar") {
      observer.observe(page, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ["aria-label"] });
    }
  }

  function setLanguage(next) {
    language = next === "ar" ? "ar" : "en";
    root.lang = language;
    root.dir = language === "ar" ? "rtl" : "ltr";
    document.title = window.GIFT445_LANGUAGE.text(title);
    switcher.setAttribute("aria-label", language === "ar" ? "لغة الموقع" : "Site language");
    for (const button of switcher.querySelectorAll("button")) {
      button.setAttribute("aria-pressed", String(button.dataset.language === language));
    }
    refresh();
  }

  switcher.addEventListener("click", event => {
    const button = event.target.closest("button[data-language]");
    if (!button || button.dataset.language === language) return;
    try { localStorage.setItem(preferencesKey, button.dataset.language); } catch (_) {}
    setLanguage(button.dataset.language);
  });

  let saved;
  try { saved = localStorage.getItem(preferencesKey); } catch (_) {}
  setLanguage(saved);
  switcher.hidden = false;
  window.addEventListener("storage", event => {
    if (event.key === preferencesKey) setLanguage(event.newValue);
  });
})();
