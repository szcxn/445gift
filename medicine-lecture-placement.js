// Current lecture practice. Original paper locations and keys are preserved for By Batch.
(() => {
  // Lecture rows from the MED445 Medicine tracking sheet. BST and CBL are listed separately.
  // https://docs.google.com/spreadsheets/d/144ohkLoNAHBDmUxEqrxdqFQAUVasXiHXmZEkyCDy2XY/edit#gid=1023420968
  const catalog = [
    {
      assessment: "Midterm", block: "Cardiology",
      lectures: [
        "Arrhythmias",
        "Acute Coronary Syndromes",
        "Heart Failure — Pathophysiology and Diagnosis",
        "Heart Failure — Prognosis and Management",
        "Rheumatic Fever and Rheumatic Heart Disease",
        "Infective Endocarditis",
        "Valvular Heart Disease"
      ]
    },
    {
      assessment: "Midterm", block: "Pulmonology",
      lectures: [
        "Asthma",
        "COPD and Bronchiectasis",
        "Community-Acquired Pneumonia",
        "Pulmonary Embolism",
        "Investigations of Lung Disease",
        "Pleural Effusion"
      ]
    },
    {
      assessment: "Midterm", block: "Nephrology",
      lectures: [
        "Hypertension",
        "Acid–Base Disorders",
        "Sodium Disorders",
        "Potassium and Calcium Disorders",
        "Acute Kidney Injury",
        "Chronic Kidney Disease",
        "Glomerular Diseases"
      ]
    },
    {
      assessment: "Midterm", block: "Gastroenterology",
      lectures: [
        "Liver Cirrhosis and Complications",
        "Abdominal Pain Including IBS",
        "Chronic Diarrhea Including Celiac Disease",
        "Gastrointestinal Bleeding",
        "Esophageal Diseases",
        "Non-Alcoholic Fatty Liver",
        "Abnormal Liver Enzymes with Selected Common Liver Diseases"
      ]
    },
    {
      assessment: "Final", block: "Rheumatology",
      lectures: [
        "Spondyloarthritis",
        "Rheumatoid Arthritis",
        "Scleroderma Spectrum Disease",
        "Systemic Lupus Erythematosus",
        "Osteoarthritis / Gout"
      ]
    },
    {
      assessment: "Final", block: "Infectious Diseases",
      lectures: [
        "Malaria and Travel Medicine",
        "AIDS/HIV",
        "Health Care Associated Infections",
        "Common Endemic Infections in the Middle East",
        "Tuberculosis"
      ]
    },
    {
      assessment: "Final", block: "Endocrine",
      lectures: [
        "Pituitary Disorders",
        "Thyroid Disorders",
        "Parathyroid Disorders",
        "Adrenal Disorders",
        "Diabetes Mellitus Type 1",
        "Diabetes Mellitus Type 2",
        "Diabetic Complications",
        "Hyperlipidemia",
        "Obesity"
      ]
    },
    {
      assessment: "Final", block: "Neurology",
      lectures: [
        "Dementia",
        "Parkinson Disease and Movement Disorders",
        "Epilepsy",
        "Multiple Sclerosis",
        "CNS Infections",
        "Ischemic and Hemorrhagic Stroke",
        "Peripheral Neuropathies",
        "Myopathies and Neuromuscular Junction Disorders"
      ]
    },
    {
      assessment: "Final", block: "Hematology & Oncology",
      lectures: [
        "Anemia",
        "Bleeding Disorders",
        "Hypercoagulable States/DVT",
        "Introduction to Cancer Diagnosis and Treatment",
        "Leukemia (Acute and Chronic)",
        "Common Solid Tumors",
        "Lymphoma"
      ]
    },
  ];
  window.GIFT445_MEDICINE_CATALOG = catalog;
  const topics = new Map(catalog.flatMap(group => group.lectures.map((lecture, index) =>
    [lecture, { cycle: group.block, term: group.assessment, order: index + 1 }])));

  const groups = [
    {
      lecture: "Systemic Lupus Erythematosus",
      cycle: "Rheumatology",
      ids: [
        "medicine-final-435-rheumatology-q002",
        "medicine-final-433-rheumatology-q002",
        "medicine-final-438-mixed-medicine-q019"
      ]
    },
    {
      lecture: "Osteoarthritis",
      cycle: "Rheumatology",
      ids: [
        "medicine-final-429-rheumatology-q003",
        "medicine-final-433-rheumatology-q001",
        "medicine-final-435-rheumatology-q005",
        "medicine-final-439-rheumatology-q006"
      ]
    },
    {
      lecture: "Spondyloarthritis",
      cycle: "Rheumatology",
      ids: [
        "medicine-final-433-rheumatology-q004",
        "medicine-final-436-rheumatology-q003",
        "medicine-final-438-mixed-medicine-q036",
        "medicine-final-441-mixed-medicine-q054",
        "medicine-final-442-rheumatology-q030",
        "medicine-final-442-rheumatology-q036"
      ]
    },
    {
      lecture: "Parathyroid Disorders",
      cycle: "Endocrine",
      ids: [
        "medicine-final-436-rheumatology-q007"
      ]
    },
    {
      lecture: "Scleroderma Spectrum Disease",
      cycle: "Rheumatology",
      ids: [
        "medicine-final-442-rheumatology-q028"
      ]
    },
    {
      lecture: "Thyroid Disorders",
      cycle: "Endocrine",
      ids: [
        "medicine-final-432-endocrinology-q031",
        "medicine-final-433-endocrinology-q026",
        "medicine-final-442-endocrinology-q054",
        "medicine-final-431-endocrinology-q025",
        "medicine-final-441-mixed-medicine-q001"
      ]
    },
    {
      lecture: "Diabetes Mellitus Type 1",
      cycle: "Endocrine",
      ids: [
        "medicine-final-429-endocrinology-q020",
        "medicine-final-436-endocrinology-q025",
        "medicine-final-439-endocrinology-q032",
        "medicine-final-441-mixed-medicine-q046",
        "medicine-final-442-endocrinology-q066"
      ]
    },
    {
      lecture: "Adrenal Disorders",
      cycle: "Endocrine",
      ids: [
        "medicine-final-435-endocrinology-q044",
        "medicine-final-443-endocrinology-q043",
        "medicine-final-436-endocrinology-q022"
      ]
    },
    {
      lecture: "Pituitary Disorders",
      cycle: "Endocrine",
      ids: [
        "medicine-final-441-mixed-medicine-q002",
        "medicine-final-442-endocrinology-q056",
        "medicine-final-443-endocrinology-q044",
        "medicine-final-441-mixed-medicine-q003"
      ]
    },
    {
      lecture: "Diabetes Mellitus Type 2",
      cycle: "Endocrine",
      ids: ["medicine-final-441-mixed-medicine-q015"]
    },
    {
      lecture: "Obesity",
      cycle: "Endocrine",
      ids: [
        "medicine-final-431-endocrinology-q013"
      ]
    },
    {
      lecture: "Parkinson Disease and Movement Disorders",
      cycle: "Neurology",
      ids: [
        "medicine-final-442-neurology-q011"
      ]
    },
    {
      lecture: "Anemia",
      cycle: "Hematology & Oncology",
      ids: [
        "medicine-midterm-432-git-hepatobiliary-q031",
        "medicine-final-438-mixed-medicine-q006"
      ]
    },
    {
      lecture: "Introduction to Cancer Diagnosis and Treatment",
      cycle: "Hematology & Oncology",
      ids: [
        "medicine-final-441-mixed-medicine-q052",
        "medicine-final-442-endocrinology-q073",
        "medicine-final-435-hematology-oncology-q076"
      ]
    },
    {
      lecture: "Lymphoma",
      cycle: "Hematology & Oncology",
      ids: [
        "medicine-final-431-hematology-oncology-q029",
        "medicine-final-432-hematology-oncology-q041",
        "medicine-final-434-hematology-oncology-q043",
        "medicine-final-437-hematology-oncology-q057",
        "medicine-final-438-mixed-medicine-q007"
      ]
    },
    {
      lecture: "Leukemia (Acute and Chronic)",
      cycle: "Hematology & Oncology",
      ids: [
        "medicine-final-436-hematology-oncology-q038"
      ]
    },
    {
      lecture: "Common Solid Tumors",
      cycle: "Hematology & Oncology",
      ids: [
        "medicine-final-437-endocrinology-q031",
        "medicine-final-438-mixed-medicine-q022",
        "medicine-final-435-hematology-oncology-q062",
        "medicine-final-441-mixed-medicine-q071",
        "medicine-final-442-endocrinology-q049",
        "medicine-final-442-endocrinology-q074"
      ]
    },
    {
      lecture: "Malaria and Travel Medicine",
      cycle: "Infectious Diseases",
      ids: [
        "medicine-final-443-infectious-diseases-q024",
        "medicine-final-429-pulmonary-q013",
        "medicine-final-442-infectious-diseases-q046",
        "medicine-final-443-infectious-diseases-q032",
        "medicine-final-443-infectious-diseases-q025"
      ]
    },
    {
      lecture: "Tuberculosis",
      cycle: "Infectious Diseases",
      ids: [
        "medicine-final-434-infectious-diseases-q012",
        "medicine-final-443-infectious-diseases-q014",
        "medicine-final-433-infectious-diseases-q013",
        "medicine-final-436-infectious-diseases-q008"
      ]
    },
    {
      lecture: "AIDS/HIV",
      cycle: "Infectious Diseases",
      ids: [
        "medicine-final-429-pulmonary-q012"
      ]
    },
    {
      lecture: "CNS Infections",
      cycle: "Neurology",
      ids: [
        "medicine-final-442-infectious-diseases-q039",
        "medicine-source-442-final-q044",
        "medicine-final-435-neurology-q056",
        "medicine-final-434-neurology-q036",
        "medicine-final-436-neurology-q034",
        "medicine-final-441-mixed-medicine-q018",
        "medicine-final-442-neurology-q017",
        "medicine-final-431-neurology-q026"
      ]
    },
    {
      lecture: "Ischemic and Hemorrhagic Stroke",
      cycle: "Neurology",
      ids: [
        "medicine-final-429-neurology-q029",
        "medicine-final-435-neurology-q058",
        "medicine-final-433-hematology-oncology-q043",
        "medicine-final-433-hematology-oncology-q046"
      ]
    },
    {
      lecture: "Multiple Sclerosis",
      cycle: "Neurology",
      ids: [
        "medicine-final-438-mixed-medicine-q008",
        "medicine-final-441-mixed-medicine-q042",
        "medicine-final-441-mixed-medicine-q047"
      ]
    },
    {
      lecture: "Peripheral Neuropathies",
      cycle: "Neurology",
      ids: [
        "medicine-final-434-neurology-q034",
        "medicine-final-435-neurology-q048",
        "medicine-final-442-neurology-q014"
      ]
    },
    {
      lecture: "Myopathies and Neuromuscular Junction Disorders",
      cycle: "Neurology",
      ids: [
        "medicine-final-435-neurology-q054",
        "medicine-final-439-neurology-q053",
        "medicine-final-434-rheumatology-q003"
      ]
    },
    {
      lecture: "Dementia",
      cycle: "Neurology",
      ids: [
        "medicine-final-429-neurology-q026",
        "medicine-final-441-mixed-medicine-q061"
      ]
    },
    {
      lecture: "Hyperlipidemia",
      cycle: "Endocrine",
      ids: [
        "medicine-final-432-endocrinology-q028",
        "medicine-final-434-endocrinology-q030",
        "medicine-final-434-hematology-oncology-q044",
        "medicine-final-436-endocrinology-q026",
        "medicine-final-437-endocrinology-q020",
        "medicine-final-437-endocrinology-q025",
        "medicine-final-437-endocrinology-q030",
        "medicine-final-439-endocrinology-q035",
        "medicine-final-441-mixed-medicine-q039",
        "medicine-final-443-endocrinology-q034",
        "medicine-final-443-endocrinology-q053",
        "medicine-final-443-endocrinology-q055",
        "medicine-final-439-endocrinology-q030",
        "medicine-final-443-endocrinology-q054"
      ]
    },
    {
      lecture: "Hypercoagulable States/DVT",
      cycle: "Hematology & Oncology",
      ids: [
        "medicine-final-429-neurology-q036",
        "medicine-final-429-neurology-q043",
        "medicine-final-435-hematology-oncology-q061",
        "medicine-final-438-mixed-medicine-q005",
        "medicine-final-439-hematology-oncology-q062",
        "medicine-final-439-hematology-oncology-q065",
        "medicine-final-441-mixed-medicine-q072",
        "medicine-final-442-cardiology-q002",
        "medicine-final-442-endocrinology-q075",
        "medicine-midterm-430-cardiology-q010",
        "medicine-midterm-436-cardiology-q008"
      ]
    },
    {
      lecture: "Pulmonary Embolism",
      cycle: "Pulmonology",
      ids: [
        "medicine-midterm-441-cardiology-q023",
        "medicine-midterm-435-pulmonary-q018",
        "medicine-midterm-431-pulmonary-q027",
        "medicine-midterm-433-pulmonary-q028",
        "medicine-midterm-436-pulmonary-q034",
        "medicine-midterm-436-pulmonary-q041",
        "medicine-midterm-437-pulmonary-q013"
      ]
    },
    {
      lecture: "Investigations of Lung Disease",
      cycle: "Pulmonology",
      ids: [
        "medicine-midterm-433-pulmonary-q017"
      ]
    },
    {
      lecture: "COPD and Bronchiectasis",
      cycle: "Pulmonology",
      ids: [
        "medicine-midterm-431-pulmonary-q022"
      ]
    },
    {
      lecture: "Chronic Diarrhea Including Celiac Disease",
      cycle: "Gastroenterology",
      ids: [
        "medicine-midterm-432-git-hepatobiliary-q030",
        "medicine-midterm-437-git-hepatobiliary-q030",
        "medicine-midterm-430-git-hepatobiliary-q031",
        "medicine-midterm-431-git-hepatobiliary-q043",
        "medicine-midterm-433-git-hepatobiliary-q049"
      ]
    },
    {
      lecture: "Gastrointestinal Bleeding",
      cycle: "Gastroenterology",
      ids: [
        "medicine-midterm-433-git-hepatobiliary-q039",
        "medicine-midterm-436-git-hepatobiliary-q082"
      ]
    },
    {
      lecture: "Abdominal Pain Including IBS",
      cycle: "Gastroenterology",
      ids: [
        "medicine-midterm-444-gift-q26"
      ]
    },
    {
      lecture: "Acute Kidney Injury",
      cycle: "Nephrology",
      ids: [
        "medicine-final-429-nephrology-q057"
      ]
    },
    {
      lecture: null,
      cycle: "Rheumatology",
      ids: ["medicine-final-441-mixed-medicine-q069"]
    },
    {
      lecture: null,
      cycle: "Nephrology",
      ids: ["medicine-midterm-431-nephrology-q039"]
    },
    {
      lecture: null,
      cycle: null,
      ids: [
        "medicine-final-432-infectious-diseases-q008",
        "medicine-final-436-hematology-oncology-q042",
        "medicine-final-429-pulmonary-q015",
        "medicine-final-433-infectious-diseases-q011",
        "medicine-final-435-infectious-diseases-q017",
        "medicine-midterm-430-nephrology-q023",
        "medicine-final-437-neurology-q046",
        "medicine-midterm-431-git-hepatobiliary-q048",
        "medicine-midterm-431-git-hepatobiliary-q050",
        "medicine-midterm-432-cardiology-q002",
        "medicine-midterm-434-cardiology-q001",
        "medicine-midterm-434-cardiology-q009",
        "medicine-midterm-435-pulmonary-q026",
        "medicine-final-434-rheumatology-q001"
      ]
    },
  ];
  const placements = new Map(groups.flatMap(group => group.ids.map(id => [id, group])));
  // These original forms have different choices or keys from their shared study card.
  const separateForms = new Set([
    "batch-medicine-midterm-436-p2892-q5",
    "batch-medicine-midterm-435-p3876-q52",
    "batch-medicine-midterm-433-p4353-q6",
    "batch-medicine-final-441-p1682-q27",
    "batch-medicine-final-438-p2986-q26",
    "batch-medicine-final-438-p2930-q18",
    "batch-medicine-final-437-p3529-q56"
  ]);
  const locationKey = item => [item.assessment, item.batchRoute || item.batch, item.questionNumber].join("|");

  window.GIFT445_PLACE_MEDICINE_LECTURES = bank => {
    const medicine = bank.filter(q => q.subjectId === "medicine");
    const byId = new Map(medicine.map(q => [q.id, q]));
    const separated = new Map();
    for (const id of separateForms) {
      const form = byId.get(id);
      if (!form?.studyQuestionId) continue;
      const keys = separated.get(form.studyQuestionId) || new Set();
      for (const location of form.sourceLocations) keys.add(locationKey(location));
      separated.set(form.studyQuestionId, keys);
    }
    return bank.map(q => {
      if (q.subjectId !== "medicine") return q;
      const study = byId.get(q.studyQuestionId) || q;
      const placement = placements.get(study.id);
      const title = placement ? placement.lecture : study.lecture;
      const lecture = ["Osteoarthritis", "Gout"].includes(title) ? "Osteoarthritis / Gout" : title;
      const topic = topics.get(lecture);
      const cycle = placement?.cycle || topic?.cycle || study.cycle;
      const isResit = q.sourceLocations?.some(location => location.batchRoute === "444-resit");
      const lectureExtra = Boolean(isResit || separateForms.has(q.id));
      const eligible = Boolean(topic && (topic.term === "Final" || study.assessment !== "Final" || placement || study.medicineMidLecture));
      const distinct = separated.get(q.id);
      return {
        ...q, cycle, lecture, lectureOrder: topic?.order ?? null,
        medicineLectureEligible: eligible,
        medicineLectureExtra: lectureExtra,
        medicineLectureTerm: eligible ? topic.term : null,
        ...(distinct ? {sourceLocations: q.sourceLocations.filter(location => !distinct.has(locationKey(location)))} : {})
      };
    });
  };
})();
