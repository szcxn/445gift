// Team 445 Community schedule, Community!C5:D60. Source exams retain their original order and keys.
// Only additional matches and retired title replacements are listed. IDs distinguish repeated questions.
(() => {
  const additions = {
    "Adolescent & Child Health": [
      "batch-community-final-438-q015",
      "batch-community-final-435-q023",
      "batch-community-final-434-q033",
      "batch-community-final-434-q038",
      "batch-community-final-430-q055"
    ],
    "Burden of disease": [
      "batch-community-final-431-q005",
      "batch-community-final-430-q032"
    ],
    "Cancer prevention and control": [
      "batch-community-final-442-q002",
      "community-final-438-q001",
      "batch-community-final-438-q003",
      "batch-community-final-438-q040",
      "batch-community-final-437-q004",
      "batch-community-final-436-q011",
      "batch-community-final-436-q012",
      "batch-community-final-435-q012",
      "batch-community-final-434-q026",
      "batch-community-final-434-q027",
      "community-final-432-q030"
    ],
    "Communicable respiratory Disease": [
      "batch-community-final-439-q026",
      "community-mid-natural-history-of-disease-and-conce-6c93242d"
    ],
    "Diabetes Prevention and control": [
      "community-final-438-q008"
    ],
    "Disparities in health": [
      "community-mid-disparities-in-health-dd3fccf3"
    ],
    "Environmental health": [
      "batch-community-final-438-q059",
      "batch-community-final-435-q020",
      "batch-community-final-430-q021"
    ],
    "Foodborne diseases": [
      "batch-community-final-439-q004",
      "batch-community-final-439-q005",
      "batch-community-final-439-q016",
      "batch-community-final-439-q028",
      "batch-community-final-439-q029",
      "community-midterm-444-gift-q10",
      "community-midterm-444-gift-q11"
    ],
    "Heat related injuries": [
      "batch-community-final-439-q002",
      "batch-community-final-438-q045",
      "batch-community-final-438-q046",
      "batch-community-final-438-q067",
      "batch-community-final-433-q010",
      "batch-community-final-432-q020",
      "batch-community-final-431-q008",
      "batch-community-final-430-q009",
      "batch-community-final-430-q010",
      "batch-community-final-430-q011",
      "batch-community-final-430-q012"
    ],
    "National & Global Health Policies & Regulations": [
      "batch-community-final-434-q003",
      "batch-community-final-433-q022",
      "batch-community-final-432-q010",
      "batch-community-final-432-q011",
      "batch-community-final-431-q003",
      "batch-community-midterm-439-q009",
      "batch-community-midterm-439-q016",
      "batch-community-midterm-439-q026",
      "batch-community-midterm-437-q022"
    ],
    "Natural history of disease and concepts of prevention and control": [
      "batch-community-final-434-q014",
      "batch-community-final-433-q016",
      "batch-community-final-430-q033"
    ],
    "Occupational health": [
      "batch-community-final-438-q012",
      "batch-community-final-438-q073",
      "batch-community-final-435-q006",
      "batch-community-final-433-q009",
      "batch-community-final-430-q013",
      "batch-community-final-430-q016",
      "batch-community-midterm-436-q008"
    ],
    "Outbreak investigation": [
      "community-final-437-q011",
      "community-final-433-q005",
      "batch-community-midterm-435-q019",
      "batch-community-midterm-433-q033",
      "batch-community-midterm-432-q021",
      "batch-community-midterm-432-q023",
      "community-mid-prevention-and-control-of-infectious-1b76f528",
      "batch-community-midterm-431-q032",
      "batch-community-midterm-431-q033"
    ],
    "Prevention & Control I": [
      "community-final-430-q026",
      "community-midterm-443-q009",
      "community-mid-natural-history-of-disease-and-conce-10a4d1cf",
      "community-mid-natural-history-of-disease-and-conce-39bbf742",
      "community-mid-natural-history-of-disease-and-conce-6d4644dd",
      "community-mid-natural-history-of-disease-and-conce-e71efdb6"
    ],
    "Prevention & Control II": [
      "community-final-439-q001",
      "community-final-438-q011",
      "community-final-437-q003",
      "community-final-431-q009"
    ],
    "Seminar: Geriatrics Health": [
      "batch-community-final-436-q004",
      "batch-community-final-434-q015",
      "batch-community-final-434-q016",
      "batch-community-final-433-q015",
      "batch-community-final-432-q025",
      "batch-community-final-432-q026",
      "batch-community-final-432-q027",
      "batch-community-midterm-441-q024",
      "batch-community-midterm-439-q027",
      "batch-community-midterm-439-q034",
      "batch-community-midterm-438-q048"
    ],
    "Seminar: Global Health Organization": [
      "community-midterm-444-gift-q01"
    ],
    "Seminar: HIV & AIDS": [
      "community-final-438-q005",
      "community-midterm-444-gift-q06",
      "community-mid-maternal-health-e438073e",
      "community-mid-prevention-and-control-of-infectious-60bf5662",
      "batch-community-midterm-439-q047",
      "community-mid-natural-history-of-disease-and-conce-d03c0155",
      "community-midterm-437-q011-o02",
      "community-mid-prevention-and-control-of-infectious-84c1bff7",
      "batch-community-midterm-434-q042",
      "community-mid-prevention-and-control-of-infectious-b0971c66",
      "batch-community-midterm-431-q048",
      "batch-community-midterm-431-q049"
    ],
    "Seminar: Mass Gathering/Disaster Medicine": [
      "batch-community-final-439-q019",
      "batch-community-final-439-q020",
      "batch-community-final-438-q029",
      "batch-community-final-437-q005",
      "batch-community-final-432-q012",
      "batch-community-final-432-q022",
      "batch-community-final-431-q007",
      "batch-community-final-430-q015",
      "batch-community-final-430-q036",
      "community-mid-prevention-and-control-of-infectious-26310b48"
    ],
    "Seminar: Premarital screening & counseling": [
      "batch-community-final-430-q041"
    ],
    "Seminar: Road traffic accidents": [
      "batch-community-final-435-q019"
    ],
    "Seminar: School health Services": [
      "batch-community-midterm-441-q006",
      "batch-community-midterm-441-q007"
    ],
    "Seminar: Substance use": [
      "community-mid-substance-use-9ea31f79",
      "community-mid-substance-use-bd75c38c"
    ],
    "Tutorial: Counselling Cancer": [
      "community-final-439-q011",
      "community-final-438-q025",
      "community-final-438-q037",
      "batch-community-final-438-q057",
      "community-final-437-q006",
      "batch-community-final-437-q008",
      "batch-community-final-437-q010",
      "batch-community-midterm-441-q014",
      "community-mid-surveillance-and-screening-84d73eaa"
    ],
    "Tutorial: Outbreak investigation": [
      "community-final-438-q032",
      "community-final-438-q072",
      "community-final-437-q021",
      "community-final-430-q007",
      "community-final-430-q008",
      "community-midterm-444-gift-q14",
      "community-mid-prevention-and-control-of-infectious-25076307",
      "community-midterm-435-q020",
      "community-midterm-432-q020",
      "community-midterm-431-q031"
    ],
    "Tutorial: Smoking Cessation & Counseling": [
      "community-final-438-q051"
    ],
    "Tutorial: Travel medicine counseling": [
      "batch-community-final-439-q009",
      "batch-community-final-438-q009",
      "batch-community-final-438-q021",
      "batch-community-final-438-q035",
      "community-final-438-q049",
      "community-final-438-q055",
      "batch-community-final-438-q066",
      "batch-community-final-438-q070",
      "batch-community-final-437-q009",
      "batch-community-final-437-q013",
      "batch-community-final-437-q016",
      "batch-community-final-437-q022",
      "batch-community-final-436-q009",
      "community-final-435-q010",
      "batch-community-final-435-q011",
      "batch-community-final-434-q004",
      "batch-community-final-434-q006",
      "batch-community-final-433-q003",
      "batch-community-final-433-q014",
      "batch-community-final-433-q030",
      "batch-community-final-432-q007",
      "batch-community-final-432-q008",
      "batch-community-final-431-q001",
      "batch-community-final-430-q038",
      "batch-community-final-430-q040",
      "batch-community-midterm-438-q005",
      "community-mid-prevention-and-control-of-infectious-ac609171",
      "batch-community-midterm-436-q021",
      "batch-community-midterm-435-q039",
      "batch-community-midterm-434-q011",
      "batch-community-midterm-434-q030",
      "batch-community-midterm-433-q006",
      "batch-community-midterm-432-q019",
      "batch-community-midterm-431-q023"
    ],
    "Zoonotic disease and one health": [
      "community-final-438-q018"
    ]
  };
  const terms = new Map(window.GIFT445_COMMUNITY_CATALOG.flatMap(group =>
    group.lectures.map(title => [title, group.assessment])));
  const extra = new Map();
  for (const [title, ids] of Object.entries(additions)) {
    for (const id of ids) extra.set(id, [...(extra.get(id) || []), title]);
  }
  window.GIFT445_COMMUNITY_ROUTES = {
    titles(question) {
      const assigned = [question.lecture, ...(question.communitySeminars || []), ...(extra.get(question.id) || [])];
      return [...new Set(assigned.filter(title => terms.has(title)))];
    },
    term: title => terms.get(title)
  };
})();
