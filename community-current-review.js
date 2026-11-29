// Course-aligned Midterm practice from the existing Community Gift sources.
(() => {
  "use strict";

  const evidenceByKey = window.GIFT445_COMMUNITY_CURRENT_EVIDENCE || {};
  const screeningCourse = ["MED445 · Surveillance and Screening · page 6 (screening categories)", "https://drive.google.com/file/d/1TPYn26N8E5YFc4Q78wSNg96y6gB8TOXK/view#page=6"];
  const colorectalGuideline = ["Saudi national guidelines · Colorectal cancer screening", "https://pubmed.ncbi.nlm.nih.gov/43050178/"];
  const noiseRecommendation = ["CDC/NIOSH · Recommended occupational noise exposure limit", "https://www.cdc.gov/niosh/noise/prevent/understand.html"];
  const lectureGroups = [
    ["Natural history of disease and concepts of prevention and control", 2, {
      "batch-community-final-434-q013": "natural-history",
      "batch-community-final-432-q009": "natural-history",
      "batch-community-final-430-q031": "natural-history",
    }],
    ["Principles of Epidemiology", 4, {
      "batch-community-midterm-432-q021": "",
      "batch-community-midterm-432-q022": "",
    }],
    ["Surveillance and Screening", 6, {
      "batch-community-midterm-441-q014": "",
      "batch-community-final-438-q057": "",
      "batch-community-final-437-q008": "",
    }],
    ["Vector borne Disease", 30, {
      "batch-community-midterm-437-q020": "vector-spraying",
      "batch-community-midterm-436-q022": "vector-control",
      "batch-community-midterm-435-q033": "vector-control",
      "batch-community-midterm-435-q034": "vector-south",
      "batch-community-midterm-431-q050": "vector-control",
      "batch-community-midterm-431-q051": "vector-diagnosis",
      "batch-community-final-438-q013": "vector-diagnosis",
      "batch-community-final-434-q005": "vector-yellow",
      "batch-community-final-434-q042": "vector-schisto",
      "batch-community-final-430-q039": "vector-repellents",
    }],
    ["Zoonotic disease and one health", 31, {
      "batch-community-midterm-438-q023": "zoonotic-brucellosis",
      "batch-community-final-442-q001": "zoonotic-3cs",
      "batch-community-final-439-q023": "zoonotic-food",
      "batch-community-final-431-q002": "zoonotic-rabies",
    }],
    ["Environmental health", 32, {
      "batch-community-final-439-q014": "environment-co",
      "batch-community-final-439-q027": "environment-exposome",
      "batch-community-final-438-q022": "environment-coli",
      "batch-community-final-438-q038": "environment-asthma",
      "batch-community-final-437-q007": "environment-coli",
      "batch-community-final-437-q017": "environment-asthma",
      "batch-community-final-436-q008": "environment-chlorine",
      "batch-community-final-436-q010": "environment-water",
      "batch-community-final-434-q043": "environment-co",
      "batch-community-final-433-q017": "environment-ozone",
      "batch-community-final-433-q026": "environment-acid",
      "batch-community-final-432-q019": "environment-acid",
      "batch-community-final-432-q029": "",
      "batch-community-final-430-q014": "occupational-mercury",
      "batch-community-final-430-q017": "environment-pm",
      "batch-community-final-430-q018": "environment-ozone-layer",
      "batch-community-final-430-q019": "environment-ozone-layer",
      "batch-community-final-430-q020": "environment-acid",
    }],
    ["Occupational health", 33, {
      "batch-community-final-439-q017": "occupational-ceramic",
      "batch-community-final-439-q018": "occupational-hierarchy",
      "batch-community-final-438-q019": "occupational-asbestos",
      "batch-community-final-438-q027": "occupational-hay",
      "batch-community-final-438-q041": "occupational-control",
      "batch-community-final-438-q071": "occupational-gold",
      "batch-community-final-437-q015": "occupational-amine",
      "batch-community-final-436-q001": "occupational-nickel",
      "batch-community-final-433-q027": "occupational-noise",
      "batch-community-final-432-q021": "occupational-noise",
    }],
    ["Climate and health", 34, {
      "batch-community-final-434-q044": "climate-fossil",
      "batch-community-final-434-q045": "climate-illness",
      "batch-community-final-433-q024": "climate-co2",
      "batch-community-final-432-q015": "climate-co2",
    }],
  ];

  const clarified = {
    "batch-community-midterm-431-q050": {
      explanation: "Malaria control means bringing disease burden down to a locally acceptable level by continuing prevention and case management. Interruption of local transmission is the objective of elimination. A is the closest Gift option, but the stem uses control and supplies no option describing control on its own.",
      objection: "The Gift gives A for a stem that asks about control. A describes interruption of transmission, the endpoint of elimination.",
      ungradedReason: "The recalled stem conflates malaria control and elimination.",
      references: [["WHO · Malaria programme terminology", "https://cdn.who.int/media/docs/default-source/malaria/mpac-documentation/mpac-documentation-day-1-march-2016-hyperlinksa5a0ca4a-6d19-452d-9afd-21198debfef7.pdf"]],
    },
    "batch-community-final-436-q010": {
      explanation: "Runoff and wastewater can introduce organisms, chemicals and suspended material into lakes and streams. A surface-water treatment system commonly uses filtration and disinfection. Any further treatment depends on the local contaminants and the design of the treatment system, so A does not identify a universal sequence or the underlying hazard.",
      objection: "The Gift gives A, but the question omits the kind of contamination and presents no clearly correct treatment requirement.",
      ungradedReason: "The answer assumes extra treatment after disinfection without specifying the contaminant or process.",
    },
    "batch-community-final-439-q017": {
      explanation: "Ceramic manufacture can expose workers to respirable crystalline silica. A diffuse nodular chest radiograph supports considering silicosis, which is absent from the options. TB is an important competing or coexisting diagnosis in a worker with silica exposure, fever and night sweats. Testing is needed to establish active TB.",
      objection: "The Gift gives C. TB warrants investigation, but the exposure and recalled radiograph also point to a silica-related disease that is missing from the options.",
      ungradedReason: "Silicosis is missing among the choices, and the stem does not establish TB.",
      references: [["CDC/NIOSH · Silicosis reporting guidelines", "https://www.cdc.gov/niosh/surveillance/respiratorydisease/silicosis-state-reporting-guidelines.html"]],
    },
    "batch-community-final-434-q044": {
      ungradedReason: "Several listed sectors are significant sources of emissions. A unique ranking requires a year, place and accounting method.",
    },
    "batch-community-final-433-q027": {
      ungradedReason: "The original omits the jurisdiction and standard. 90 dBA is the U.S. OSHA limit for eight hours, while NIOSH recommends 85 dBA.",
      references: [noiseRecommendation],
    },
    "batch-community-final-432-q021": {
      ungradedReason: "The original omits the jurisdiction and standard. 90 dBA is the U.S. OSHA limit for eight hours, while NIOSH recommends 85 dBA.",
      references: [noiseRecommendation],
    },
    "community-final-434-q017": {
      ungradedReason: "The cited lecture provides an all-age estimate. The recalled age-specific ranking requires a dataset and year.",
    },
    "community-final-432-q016": {
      ungradedReason: "The cited lecture provides an all-age estimate. The recalled age-specific ranking requires a dataset and year.",
    },
    "community-final-430-q005": {
      ungradedReason: "The stem gives no data for ranking health problems in Saudi schoolchildren.",
    },
    "community-final-436-q007": {
      ungradedReason: "The level of prevention depends on whether closure aims to protect uninfected classmates or identify and manage existing cases.",
    },
    "community-final-438-q054": {
      ungradedReason: "The question gives no reliable criterion for resuming breastfeeding after treatment of brucellosis.",
      references: [["CDC · When to temporarily stop and resume breastfeeding", "https://www.cdc.gov/breastfeeding-special-circumstances/hcp/contraindications/index.html"]],
    },
    "batch-community-midterm-441-q014": {
      references: [screeningCourse, colorectalGuideline],
    },
    "batch-community-final-437-q008": {
      references: [screeningCourse, colorectalGuideline],
    },
    "batch-community-final-438-q057": {
      references: [screeningCourse, ["Saudi Ministry of Health · Early detection of cancer", "https://www.moh.gov.sa/en/awarenessplateform/chronicdisease/pages/early-detection-of-cancer.aspx"]],
    },
    "batch-community-midterm-432-q021": {
      references: [["Team 445 · Principles of Epidemiology · page 5 (case definition)", "https://drive.google.com/file/d/17ZtPl-6_qPEyApCEDw9ZWW1WGCaaoVNl/view#page=5"]],
    },
    "batch-community-midterm-432-q022": {
      references: [["CDC Field Epidemiology Manual · Epidemic curves", "https://www.cdc.gov/field-epi-manual/php/chapters/describing-epi-data.html"]],
      strengthenEvidence: true,
    },
  };

  const batch444Evidence = {
    "community-midterm-444-gift-q03": ["occupational-heat-syncope"],
    "community-midterm-444-gift-q08": ["environment-fluoride"],
    "community-midterm-444-gift-q09": ["environment-water", "occupational-mercury"],
    "community-midterm-444-gift-q12": ["vector-yellow", "vector-mosquito"],
    "community-midterm-444-gift-q13": ["zoonotic-3cs", "zoonotic-mers"],
  };

  const placements = new Map(lectureGroups.flatMap(([lecture, lectureOrder, matches]) =>
    Object.entries(matches).map(([id, evidenceKey]) => [id, { lecture, lectureOrder, evidenceKey }])));

  function refreshBatch444(question, evidenceKeys) {
    const prior = question.midterm444Review;
    const evidence = evidenceKeys.map(key => evidenceByKey[key]).filter(Boolean).map(source => ({
      sourceId: source.sourceId,
      lectureTitle: source.title,
      pdfPage: source.page,
      url: source.url,
      supportRole: source.relation === "direct" ? "direct" : "related",
      quote: source.quote,
      unit: source.unit,
      sourceSection: source.cohortLabel,
      image: source.image,
    }));
    const isHeatInjury = question.id === "community-midterm-444-gift-q03";
    return {
      ...question,
      ...(isHeatInjury
        ? { lecture: "Heat related injuries", communityPracticeAssessment: "Final" }
        : { midtermLecturePractice: true }),
      midterm444Review: {
        ...prior,
        basisNote: isHeatInjury ? "Current course topic: Heat related injuries. The original question remains in its Gift batch." : "",
        evidence: [...prior.evidence, ...evidence],
      },
    };
  }

  window.GIFT445_REVIEW_CURRENT_COMMUNITY = bank => {
    const relatedNaturalHistory = bank.find(question => question.id === "community-final-433-q002")?.communityReview?.evidence;
    return bank.map(question => {
      const evidenceKeys = batch444Evidence[question.id];
      if (evidenceKeys && question.midterm444Review) return refreshBatch444(question, evidenceKeys);
      const placement = placements.get(question.id);
      const reviewChange = clarified[question.id];
      if (!placement && !reviewChange) return question;

      const review = { ...question.communityReview };
      const newEvidence = placement?.evidenceKey === "natural-history" ? relatedNaturalHistory : evidenceByKey[placement?.evidenceKey];
      const references = [...(review.references || [])];
      if (newEvidence?.relation === "background" && review.evidence?.relation === "direct") {
        references.push({ title: `${newEvidence.cohortLabel} · ${newEvidence.title} · page ${newEvidence.page} (related)`, url: newEvidence.url });
      } else if (newEvidence) {
        if (review.evidence?.url && review.evidence.url !== newEvidence.url) {
          references.push({ title: `${review.evidence.cohortLabel} · ${review.evidence.title} · page ${review.evidence.page}`, url: review.evidence.url });
        }
        review.evidence = newEvidence;
        if (newEvidence.relation === "direct") review.basis = "lecture";
      }
      if (reviewChange?.strengthenEvidence && review.evidence) {
        review.evidence = { ...review.evidence, relation: "direct" };
        review.basis = "lecture";
      }
      for (const [title, url] of reviewChange?.references || []) {
        if (!references.some(reference => reference.url === url)) references.push({ title, url });
      }
      if (reviewChange?.explanation) review.explanation = reviewChange.explanation;
      if (reviewChange?.objection) review.objection = reviewChange.objection;
      if (references.length) review.references = references;

      return {
        ...question,
        ...(placement ? {
          lecture: placement.lecture,
          lectureOrder: placement.lectureOrder,
          midtermLecturePractice: true,
        } : {}),
        communityReview: review,
        ...(reviewChange?.ungradedReason ? {
          giftReview: { ...question.giftReview, gradingAnswers: [], ungradedReason: reviewChange.ungradedReason },
        } : {}),
      };
    });
  };
})();
