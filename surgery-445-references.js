(() => {
  const sources = {
    "11PY8Q-mJG7jNRX8jcOEzFyafZX1gb6k0": {"title": "Trauma 351", "unit": "page", "cohortLabel": "MED445 lecturer slides", "sourceSha256": "7bde9134a862bd97b6b52439bca1e6351bc19f8a9ff4dcbed33ed7e413f64f7c", "url": "https://drive.google.com/file/d/11PY8Q-mJG7jNRX8jcOEzFyafZX1gb6k0/view"},
    "14ONJdgC0SMtDG57WybK7J_Ze29BYjszc": {"title": "14) 351 SURG Venous Diseases, Lymphatic Diseases, and Compartment", "unit": "page", "cohortLabel": "MED445 lecturer slides", "sourceSha256": "98789cbf502cd6bec129712b6cc47401ef05bfe021e68d505feb737b48a0b149", "url": "https://drive.google.com/file/d/14ONJdgC0SMtDG57WybK7J_Ze29BYjszc/view"},
    "18JW7XzJqdEMzOgOlsJt_NL1U_ajqvkQM": {"title": "L11-Atherosclerotic and Common Arterial Disease", "unit": "page", "cohortLabel": "Team 445", "sourceSha256": "0d0a2d704f9b7e8efedb9b1786458d8538952229079fddb581589a3a373fa496", "url": "https://drive.google.com/file/d/18JW7XzJqdEMzOgOlsJt_NL1U_ajqvkQM/view"},
    "1BHk79CYo1nVLL2P7pEheWCpBjyVdFSmG": {"title": "T2-Approaches to Patients with Hemoptysis and Dyspnea", "unit": "page", "cohortLabel": "Team 445", "sourceSha256": "398c6b045837016e7d71330c8f9f15607aae47965ffe2a08c1d410b0417ab3ab", "url": "https://drive.google.com/file/d/1BHk79CYo1nVLL2P7pEheWCpBjyVdFSmG/view"},
    "1Bar3aLYkoEb35LViqQCjPVo7hfX54fzu": {"title": "L9-Presentation & Management Of Common Thoracic Diseases", "unit": "page", "cohortLabel": "Team 445", "sourceSha256": "f10220fe51d13d5009e9d45375963f0e37c6412e91058f5fc8d059ba5de53072", "url": "https://drive.google.com/file/d/1Bar3aLYkoEb35LViqQCjPVo7hfX54fzu/view"},
    "1BmNLoeh_sh3PP0R64PYeVVAB1IRjOhBr": {"title": "L16-Common surgical diseases of the small and large bowel.", "unit": "page", "cohortLabel": "Team 445", "sourceSha256": "33c419b2f55b465383b8f115b341a2566e45ff0aba6e1a6b7b1a50b93d08768e", "url": "https://drive.google.com/file/d/1BmNLoeh_sh3PP0R64PYeVVAB1IRjOhBr/view"},
    "1Fv6NiRwldacQWhOXGWJC2bupy3zaNskf": {"title": "L2 - Intravenous  Fluids & Electrolytes", "unit": "page", "cohortLabel": "Team 445", "sourceSha256": "d18c5bc4d980e872c2dd4520b39a7d3c25ee7fd55a746fe9d4e054a318a1616d", "url": "https://drive.google.com/file/d/1Fv6NiRwldacQWhOXGWJC2bupy3zaNskf/view"},
    "1GPegcWIM8ifYeES54yfKGoL45H6ocbaC": {"title": "L12-Venous Diseases, Lymphatic Diseases, and Compartment Syndrome", "unit": "page", "cohortLabel": "Team 445", "sourceSha256": "3bda57f3a3a7a928b5df564aaa7b16ce68fffec36c04d33cebacbec371656682", "url": "https://drive.google.com/file/d/1GPegcWIM8ifYeES54yfKGoL45H6ocbaC/view"},
    "1Gkgcq9GDUW8CzmkOu0XXllGq5DPQC8n4": {"title": "L21- Pathophysiology and interpretation of pain in surgical patient", "unit": "page", "cohortLabel": "Team 445", "sourceSha256": "8801b8950673407f26b2e733542019f595d42489da44231697cb8fd82aca697a", "url": "https://drive.google.com/file/d/1Gkgcq9GDUW8CzmkOu0XXllGq5DPQC8n4/view"},
    "1Gq5tAReDxiCth4iwAfm0myrrgcE1CY-T": {"title": "L10 Venous Diseases", "unit": "page", "cohortLabel": "Team 444", "sourceSha256": "c1713f8293613b3727a8dc04241734146c56d24bbaa4f76a750bb7429d0477f3", "url": "https://drive.google.com/file/d/1Gq5tAReDxiCth4iwAfm0myrrgcE1CY-T/view"},
    "1IFhv3ubcmyoUs_eOapfabSNC9XygQ1tv": {"title": "L5. Shock and metabolic response to injury", "unit": "page", "cohortLabel": "Team 445", "sourceSha256": "351c7c2be00206116696e480f94f8625c27437b4295da074b55374b63fba6950", "url": "https://drive.google.com/file/d/1IFhv3ubcmyoUs_eOapfabSNC9XygQ1tv/view"},
    "1KO2nKtdVPsLFzbt6BNnCOiShPYxymJic": {"title": "L1) Trauma", "unit": "page", "cohortLabel": "Team 444", "sourceSha256": "633d43306efcb7b935f3ffd7d1ef2e068c46274371d629db1646e45d5fffa2dd", "url": "https://drive.google.com/file/d/1KO2nKtdVPsLFzbt6BNnCOiShPYxymJic/view"},
    "1K_w-4_oA8IRpTgGXOW3AAEywOuPYYFek": {"title": "L18-Common Surgical Diseases of the Liver", "unit": "page", "cohortLabel": "Team 445", "sourceSha256": "e2dce98e033e1487d61347ec8a3280c779def9d274e01814f3bc31005c2b9f95", "url": "https://drive.google.com/file/d/1K_w-4_oA8IRpTgGXOW3AAEywOuPYYFek/view"},
    "1MwWbo3gAYeFGIfR35lCa6isVzB-JYtkN": {"title": "Common Biliary Diseases", "unit": "page", "cohortLabel": "Team 445", "sourceSha256": "81e7be53074023fa5b22b53afba87d7baba1de78c01966ff7faf5dd9acc91ed9", "url": "https://drive.google.com/file/d/1MwWbo3gAYeFGIfR35lCa6isVzB-JYtkN/view"},
    "1NzTkTWyZmtT3GdvxBeU5whfRthnSHRAJ": {"title": "L9) Arterial Diseases", "unit": "page", "cohortLabel": "Team 444", "sourceSha256": "404dbae9b0a8662333a359813f09d3a1ac3ea329e331742b44e5eb88512459af", "url": "https://drive.google.com/file/d/1NzTkTWyZmtT3GdvxBeU5whfRthnSHRAJ/view"},
    "1Vn6cJftQ9-X1IrBoRDuaf0su6q9N19h8": {"title": "L7- Principles of Surgical Oncology", "unit": "page", "cohortLabel": "Team 445", "sourceSha256": "c1b7fd58c0d544797920db0ffde1b7b942eb1300a8e83b2203772381127c1dde", "url": "https://drive.google.com/file/d/1Vn6cJftQ9-X1IrBoRDuaf0su6q9N19h8/view"},
    "1XCHk20UxoYR7Y-t7XpVwDCDPgxczLUzD": {"title": "L11 Vascular investigations", "unit": "page", "cohortLabel": "Team 444", "sourceSha256": "7f425595eee5c977181256b1a3bdcb95aa7398154ca4220e1983a9a677a2127a", "url": "https://drive.google.com/file/d/1XCHk20UxoYR7Y-t7XpVwDCDPgxczLUzD/view"},
    "1YrzFoEdVXULAfjG8tyGdbHor_IMvlrSY": {"title": "L15-Common disease of stomach and Duodenum", "unit": "page", "cohortLabel": "Team 445", "sourceSha256": "d9f7922ea3e44482c22a7e578b60dddfcfb9bd57a6f0279b772aa167d937c343", "url": "https://drive.google.com/file/d/1YrzFoEdVXULAfjG8tyGdbHor_IMvlrSY/view"},
    "1Z84iHRSmNMVajcexAFMYUYidqimfS_jz": {"title": "Common pancreatic Dis", "unit": "page", "cohortLabel": "MED445 lecturer slides", "sourceSha256": "d9b9c1bef2198adf6534661de480f174106996b5466a0e5f1f6d1f6b090495db", "url": "https://drive.google.com/file/d/1Z84iHRSmNMVajcexAFMYUYidqimfS_jz/view"},
    "1ZrgW74yPq1GNxXWlSdC2xQkdkBdS9v16": {"title": "L4- Transfusion of Blood Products", "unit": "page", "cohortLabel": "Team 445", "sourceSha256": "21b99b2ccfdf884b833b46ad2a1d849f6699d19a8213605c2f6c5b295a3ee0f8", "url": "https://drive.google.com/file/d/1ZrgW74yPq1GNxXWlSdC2xQkdkBdS9v16/view"},
    "1aWUte5mNyVw9wQ-vg2Sbeme-d0oV8cxK": {"title": "L10- Common esophageal disorder 2", "unit": "page", "cohortLabel": "Team 445", "sourceSha256": "557aa0de8e5b898ebdbf7a32bdc70dfd299111dc5bb989176f99f1aa9701e38a", "url": "https://drive.google.com/file/d/1aWUte5mNyVw9wQ-vg2Sbeme-d0oV8cxK/view"},
    "1b703sUhMT1xLOny3MpZFwWynali4xFwN": {"title": "L17- Common Anorectal Conditions", "unit": "page", "cohortLabel": "Team 445", "sourceSha256": "89f6028cba93a2791a74f7ad2324db6b4099f4029ef223a154bde89ff433013d", "url": "https://drive.google.com/file/d/1b703sUhMT1xLOny3MpZFwWynali4xFwN/view"},
    "1bG_4DexMcLkb4LlEIuco6p-T7XKErB1d": {"title": "L6- Nutrition of the Surgical patient", "unit": "page", "cohortLabel": "Team 445", "sourceSha256": "d353027c02f03c673328f4c61a9768372a440be9ce858755ff489e564f73aea2", "url": "https://drive.google.com/file/d/1bG_4DexMcLkb4LlEIuco6p-T7XKErB1d/view"},
    "1ejpTKaEGjbuzacqJtd5DNHG2dFGtaOd7": {"title": "Cardiac Sciences", "unit": "slide", "cohortLabel": "MED445 lecturer slides", "sourceSha256": "3fd69da1dee2a656f209e8540e36fca8e9e13a1fbf0edde6deb6c4763e966b39", "url": "https://drive.google.com/file/d/1ejpTKaEGjbuzacqJtd5DNHG2dFGtaOd7/view"},
    "1iglwxaUlY7SyK6siK5_f9zGxLqKoVIM9": {"title": "L7)Cardiac Science", "unit": "page", "cohortLabel": "Team 444", "sourceSha256": "d8a75e322cc1078d79c73367fe07f67739a49256b13be34016196b851b329589", "url": "https://drive.google.com/file/d/1iglwxaUlY7SyK6siK5_f9zGxLqKoVIM9/view"},
    "1jrtZEstMZPB29d8nICFYq3CIHR3eFxzj": {"title": "3rd year colorectal mass and screening", "unit": "page", "cohortLabel": "MED445 lecturer slides", "sourceSha256": "3857b4377ec137a6e176be3fbe6acb6172dc6b36d73e5120690ccca1ebb6baf7", "url": "https://drive.google.com/file/d/1jrtZEstMZPB29d8nICFYq3CIHR3eFxzj/view"},
    "1m0Ov1jwk6xZNUrK4clrl8GC1jQe9vwfj": {"title": "T1- Approach to Venous ulcer", "unit": "page", "cohortLabel": "Team 445", "sourceSha256": "6800121f513bd98914395bcc001fd731cae50e5e1e8dd4d939c7a79958ed1bc7", "url": "https://drive.google.com/file/d/1m0Ov1jwk6xZNUrK4clrl8GC1jQe9vwfj/view"},
    "1nMTBBPHVmTuG9bdZ78GuNzI53giCQAMU": {"title": "L13 - Abdominal & Groin Hernias", "unit": "page", "cohortLabel": "Team 445", "sourceSha256": "dd3adfc420df70b5dd3f80dc8f3d2f73ae4d96f5a5bf75af15d224d82b3630c9", "url": "https://drive.google.com/file/d/1nMTBBPHVmTuG9bdZ78GuNzI53giCQAMU/view"},
    "1s9jnfIAgH-XosFWleSM5hfLCSGtZGFdD": {"title": "T6 Neck swelling", "unit": "page", "cohortLabel": "Team 444", "sourceSha256": "0d34340ceefc5360e48ab953e77f20c899ff9be0bfc4b15bca0a448b2ce09d05", "url": "https://drive.google.com/file/d/1s9jnfIAgH-XosFWleSM5hfLCSGtZGFdD/view"},
    "1tAVkvKg45UJdDZY1EowMYe8kOL3MsTcQ": {"title": "T8-Jaundice", "unit": "page", "cohortLabel": "Team 445", "sourceSha256": "6bc16ada28bdc782a2810dad4eb36e5b031e273e52df8a64e598cf2a047d2deb", "url": "https://drive.google.com/file/d/1tAVkvKg45UJdDZY1EowMYe8kOL3MsTcQ/view"},
    "1wy1InsCbMaZszyYl24MBRP-ugjafy7sU": {"title": "L3- General complications of surgery", "unit": "page", "cohortLabel": "Team 445", "sourceSha256": "1586713f6421550f647f510909d3a7ff95091e1ac36d1dcc578601cb563b292a", "url": "https://drive.google.com/file/d/1wy1InsCbMaZszyYl24MBRP-ugjafy7sU/view"},
    "1yUNyCsbbsWsDkNTxCHXORfTkchMYbMbu": {"title": "L8. Wound healing & management", "unit": "page", "cohortLabel": "Team 445", "sourceSha256": "156873366a74d68b207a29190bab29c70e10cc0a2ac9092a1fc5fe174b6488c4", "url": "https://drive.google.com/file/d/1yUNyCsbbsWsDkNTxCHXORfTkchMYbMbu/view"},
  };

  const references = [
    {"sourceId": "11PY8Q-mJG7jNRX8jcOEzFyafZX1gb6k0", "page": 11, "relation": "direct", "quoteParts": ["A Airway / C-spine protection", "B Breathing / Life-threatening chest injury", "C Circulation / Stop the bleeding"], "image": "lecture-media/surgery-445/11PY8Q-mJG7jNRX8jcOEzFyafZX1gb6k0-p11.jpg", "imageSha256": "20cb81117e36094d287b5dd8845c121de4f299230500516a624c14984d3f7680",
      questions: [
        "batch-surgery-final-437-q38-s210", "batch-surgery-final-437-q9-s181", "batch-surgery-midterm-432-q10-s536",
        "surgery-midterm-q0155", "surgery-midterm-q0158", "surgery-midterm-q0196",
      ]},
    {"sourceId": "11PY8Q-mJG7jNRX8jcOEzFyafZX1gb6k0", "page": 11, "relation": "direct", "quoteParts": ["A Airway / C-spine protection", "B Breathing / Life-threatening chest injury", "C Circulation / Stop the bleeding", "D Disability / Intracranial mass lesion", "E Exposure / Environment/ Body temp"], "image": "lecture-media/surgery-445/11PY8Q-mJG7jNRX8jcOEzFyafZX1gb6k0-p11.jpg", "imageSha256": "20cb81117e36094d287b5dd8845c121de4f299230500516a624c14984d3f7680",
      questions: [
        "batch-surgery-midterm-438-q1-s215", "batch-surgery-midterm-438-q19-s233", "surgery-midterm-q0145",
        "surgery-midterm-q0147",
      ]},
    {"sourceId": "11PY8Q-mJG7jNRX8jcOEzFyafZX1gb6k0", "page": 12, "relation": "direct", "quoteParts": ["Chin lift/ Modified jaw thrust", "Remove Foreign bodies", "Definitive airway as necessary"], "image": "lecture-media/surgery-445/11PY8Q-mJG7jNRX8jcOEzFyafZX1gb6k0-p12.jpg", "imageSha256": "8f8e31a525640568ffa754a6b1ae784069d62325c56ffcb2fc3ab6e8fcdfcd8b", "note": "Jaw thrust opens the airway while minimizing cervical movement. The slide names the maneuver; the exact stem supplies collar and snoring.",
      questions: [
        "batch-surgery-final-431-q5-s394", "surgery-midterm-q0201",
      ]},
    {"sourceId": "11PY8Q-mJG7jNRX8jcOEzFyafZX1gb6k0", "page": 12, "relation": "related", "quoteParts": ["Evaluate patency : Snoring, Gurgling, hoarseness, stridor", "Definitive airway as necessary"], "image": "lecture-media/surgery-445/11PY8Q-mJG7jNRX8jcOEzFyafZX1gb6k0-p12.jpg", "imageSha256": "8f8e31a525640568ffa754a6b1ae784069d62325c56ffcb2fc3ab6e8fcdfcd8b", "note": "Equivalent source version has sleepy/snoring patient and no jaw-thrust choice; endotracheal intubation is the best offered definitive intervention. Current445 source supports snoring obstruction and definitive airway when necessary.",
      questions: [
        "batch-surgery-final-437-q7-s179", "surgery-midterm-q0335",
      ]},
    {"sourceId": "11PY8Q-mJG7jNRX8jcOEzFyafZX1gb6k0", "page": 12, "relation": "related", "quoteParts": ["Evaluate patency : Snoring, Gurgling, hoarseness, stridor", "Definitive airway as necessary"], "image": "lecture-media/surgery-445/11PY8Q-mJG7jNRX8jcOEzFyafZX1gb6k0-p12.jpg", "imageSha256": "8f8e31a525640568ffa754a6b1ae784069d62325c56ffcb2fc3ab6e8fcdfcd8b", "note": "Snoring airway obstruction is supported, but the source stem omits consciousness description, so it cannot confirm which definitive intervention is required. Keep uncertainty unscored.",
      questions: [
        "batch-surgery-final-437-q36-s208", "surgery-midterm-q0157",
      ]},
    {"sourceId": "11PY8Q-mJG7jNRX8jcOEzFyafZX1gb6k0", "page": 17, "relation": "direct", "quoteParts": ["Best verbal response", "Confused", "4"], "image": "lecture-media/surgery-445/11PY8Q-mJG7jNRX8jcOEzFyafZX1gb6k0-p17.jpg", "imageSha256": "6ad7292473c1dd43fba37ae805089b80b3650007a63730ebe77c66abfff608d3", "note": "Text transcribed from the figure/table on this page.",
      questions: [
        "batch-surgery-final-432-q13-s377", "batch-surgery-final-437-q2-s174", "batch-surgery-final-437-q48-s220",
        "surgery-midterm-q0151", "surgery-midterm-q0197", "surgery-source-437-final-q048",
      ]},
    {"sourceId": "11PY8Q-mJG7jNRX8jcOEzFyafZX1gb6k0", "page": 17, "relation": "direct", "quoteParts": ["Best verbal response", "Incomprehensible sounds", "2"], "image": "lecture-media/surgery-445/11PY8Q-mJG7jNRX8jcOEzFyafZX1gb6k0-p17.jpg", "imageSha256": "6ad7292473c1dd43fba37ae805089b80b3650007a63730ebe77c66abfff608d3", "note": "Text transcribed from the figure/table on this page.",
      questions: [
        "batch-surgery-final-431-q7-s396", "surgery-midterm-q0203",
      ]},
    {"sourceId": "11PY8Q-mJG7jNRX8jcOEzFyafZX1gb6k0", "page": 17, "relation": "direct", "quoteParts": ["Spontaneously", "4", "Inappropriate words", "3", "Moves to localized pain", "5"], "image": "lecture-media/surgery-445/11PY8Q-mJG7jNRX8jcOEzFyafZX1gb6k0-p17.jpg", "imageSha256": "6ad7292473c1dd43fba37ae805089b80b3650007a63730ebe77c66abfff608d3", "note": "Text transcribed from the figure/table on this page.",
      questions: [
        "surgery-midterm-444-gift-q13",
      ]},
    {"sourceId": "11PY8Q-mJG7jNRX8jcOEzFyafZX1gb6k0", "page": 17, "relation": "direct", "quoteParts": ["Spontaneously", "4", "Oriented to time, place, and person", "5", "Obeys commands", "6"], "image": "lecture-media/surgery-445/11PY8Q-mJG7jNRX8jcOEzFyafZX1gb6k0-p17.jpg", "imageSha256": "6ad7292473c1dd43fba37ae805089b80b3650007a63730ebe77c66abfff608d3", "note": "Text transcribed from the figure/table on this page. This is the intended E4+V5+M6=15 if command-following is accepted through eyes/tongue. Limb paralysis makes conventional motor testing limited; the slide does not explicitly describe adapted scoring in spinal paralysis.",
      questions: [
        "batch-surgery-final-437-q4-s176", "batch-surgery-final-437-q40-s212", "surgery-midterm-q0153",
        "surgery-midterm-q0160",
      ]},
    {"sourceId": "11PY8Q-mJG7jNRX8jcOEzFyafZX1gb6k0", "page": 17, "relation": "direct", "quoteParts": ["To pain", "2", "Incomprehensible sounds", "2", "Abnormal extension (decerebrate)", "2"], "image": "lecture-media/surgery-445/11PY8Q-mJG7jNRX8jcOEzFyafZX1gb6k0-p17.jpg", "imageSha256": "6ad7292473c1dd43fba37ae805089b80b3650007a63730ebe77c66abfff608d3", "note": "Text transcribed from the figure/table on this page.",
      questions: [
        "batch-surgery-midterm-438-q21-s235", "surgery-final-q0969",
      ]},
    {"sourceId": "11PY8Q-mJG7jNRX8jcOEzFyafZX1gb6k0", "page": 17, "relation": "direct", "quoteParts": ["To speech", "3", "Confused", "4", "Moves to localized pain", "5"], "image": "lecture-media/surgery-445/11PY8Q-mJG7jNRX8jcOEzFyafZX1gb6k0-p17.jpg", "imageSha256": "6ad7292473c1dd43fba37ae805089b80b3650007a63730ebe77c66abfff608d3", "note": "Text transcribed from the figure/table on this page.",
      questions: [
        "batch-surgery-final-435-q41-s299", "surgery-midterm-q0181",
      ]},
    {"sourceId": "11PY8Q-mJG7jNRX8jcOEzFyafZX1gb6k0", "page": 17, "relation": "direct", "quoteParts": ["To speech", "3", "Confused", "4", "Obeys commands", "6"], "image": "lecture-media/surgery-445/11PY8Q-mJG7jNRX8jcOEzFyafZX1gb6k0-p17.jpg", "imageSha256": "6ad7292473c1dd43fba37ae805089b80b3650007a63730ebe77c66abfff608d3", "note": "Text transcribed from the figure/table on this page.",
      questions: [
        "batch-surgery-final-430-q16-s453", "batch-surgery-final-436-q24-s287", "surgery-midterm-q0173",
        "surgery-midterm-q0214",
      ]},
    {"sourceId": "11PY8Q-mJG7jNRX8jcOEzFyafZX1gb6k0", "page": 19, "relation": "direct", "quoteParts": ["If in doubt, establish definitive airway"], "image": "lecture-media/surgery-445/11PY8Q-mJG7jNRX8jcOEzFyafZX1gb6k0-p19.jpg", "imageSha256": "7cf0b2ea44ece41aca08dad979cc0393dfce652f64e5fee231e3d2ea5e6aabd2", "note": "Supports definitive airway protection in an obtunded trauma patient. Apply the GCS/airway findings from the stem; this bullet does not itself state a numerical GCS cutoff.",
      questions: [
        "batch-surgery-midterm-439-q2-s146", "surgery-midterm-444-gift-q12", "surgery-midterm-q0109",
        "surgery-midterm-q0141",
      ]},
    {"sourceId": "11PY8Q-mJG7jNRX8jcOEzFyafZX1gb6k0", "page": 19, "relation": "direct", "quoteParts": ["Oxygen for all trauma patients", "Chest tube may be definitive for chest injury"], "image": "lecture-media/surgery-445/11PY8Q-mJG7jNRX8jcOEzFyafZX1gb6k0-p19.jpg", "imageSha256": "7cf0b2ea44ece41aca08dad979cc0393dfce652f64e5fee231e3d2ea5e6aabd2",
      questions: [
        "surgery-midterm-444-gift-q16", "surgery-midterm-q0106", "surgery-midterm-q0735",
      ]},
    {"sourceId": "11PY8Q-mJG7jNRX8jcOEzFyafZX1gb6k0", "page": 19, "relation": "related", "quoteParts": ["2 large-caliber IVs"], "image": "lecture-media/surgery-445/11PY8Q-mJG7jNRX8jcOEzFyafZX1gb6k0-p19.jpg", "imageSha256": "7cf0b2ea44ece41aca08dad979cc0393dfce652f64e5fee231e3d2ea5e6aabd2", "note": "Supports two large-bore IVs but does not explicitly distinguish peripheral vs central. Preserve the peripheral-access clinical reasoning without claiming that missing detail is in this slide.",
      questions: [
        "batch-surgery-midterm-437-q1-s292", "surgery-midterm-q0149",
      ]},
    {"sourceId": "11PY8Q-mJG7jNRX8jcOEzFyafZX1gb6k0", "page": 20, "relation": "direct", "quoteParts": ["Adjuncts", "CXR/Pelvic X ray"], "image": "lecture-media/surgery-445/11PY8Q-mJG7jNRX8jcOEzFyafZX1gb6k0-p20.jpg", "imageSha256": "da7bde58fb9951651e9fa55e08a429f333981185ea3ca9adb5c49730c30b6fe7",
      questions: [
        "batch-surgery-final-431-q6-s395", "surgery-midterm-q0202",
      ]},
    {"sourceId": "11PY8Q-mJG7jNRX8jcOEzFyafZX1gb6k0", "page": 20, "relation": "direct", "quoteParts": ["Adjuncts", "NGT/Foley (when to not insert them ?)"], "image": "lecture-media/surgery-445/11PY8Q-mJG7jNRX8jcOEzFyafZX1gb6k0-p20.jpg", "imageSha256": "da7bde58fb9951651e9fa55e08a429f333981185ea3ca9adb5c49730c30b6fe7",
      questions: [
        "batch-surgery-midterm-442-q2-s48", "batch-surgery-midterm-443-q19-s19", "surgery-midterm-444-gift-q09",
        "surgery-midterm-q0122", "surgery-midterm-q0124",
      ]},
    {"sourceId": "11PY8Q-mJG7jNRX8jcOEzFyafZX1gb6k0", "page": 22, "relation": "related", "quoteParts": ["RUQ", "Peritoneal FF", "LUQ", "Peritoneal FF", "Suprapubic", "Peritoneal FF"], "image": "lecture-media/surgery-445/11PY8Q-mJG7jNRX8jcOEzFyafZX1gb6k0-p22.jpg", "imageSha256": "b3e69e57c78db8ade4364ec12ab2b3437001036f84c626c0e638c4939fcc9299", "note": "Text transcribed from the figure/table on this page. The drawing directly shows RUQ free-fluid assessment. It does not label Morison pouch by name or state where fluid collects first. Retain the older444 precise reference for that claim.",
      questions: [
        "batch-surgery-midterm-443-q16-s16", "surgery-midterm-q0120",
      ]},
    {"sourceId": "11PY8Q-mJG7jNRX8jcOEzFyafZX1gb6k0", "page": 23, "relation": "related", "quoteParts": ["Blunt abdominal trauma", "Abdominal examination", "Abdominal", "CT scan"], "image": "lecture-media/surgery-445/11PY8Q-mJG7jNRX8jcOEzFyafZX1gb6k0-p23.jpg", "imageSha256": "7a51680a23b02035a72c33c95462d63fd1644a8fd16e263662496216c88c2e12", "note": "Text transcribed from the figure/table on this page. Abdominal trauma algorithm is related context only: it does not directly prove FAST over the other listed studies in this exact tense/tympanic stable abdomen. Existing explanation correctly limits FAST sensitivity for bowel injury.",
      questions: [
        "batch-surgery-final-431-q16-s405", "surgery-midterm-q0209",
      ]},
    {"sourceId": "11PY8Q-mJG7jNRX8jcOEzFyafZX1gb6k0", "page": 24, "relation": "direct", "quoteParts": ["CT Scan", "Hollow", "visceral injury?", "Yes", "Exploratory", "laparotomy"], "image": "lecture-media/surgery-445/11PY8Q-mJG7jNRX8jcOEzFyafZX1gb6k0-p24.jpg", "imageSha256": "5a4fcfc19a9dc258385bb9be50416945bc20a8f9960e9d2d13691a421a8473e4", "note": "Text transcribed from the figure/table on this page. Visual flow: hollow visceral injury identified on CT -> exploratory laparotomy. This is a stronger fit than the older penetrating-trauma indication slide for this blunt-injury stem.",
      questions: [
        "surgery-midterm-q0117",
      ]},
    {"sourceId": "11PY8Q-mJG7jNRX8jcOEzFyafZX1gb6k0", "page": 24, "relation": "direct", "quoteParts": ["Hemodynamically", "Stable", "Abd tenderness", "Abd wall contusion", "CT Scan"], "image": "lecture-media/surgery-445/11PY8Q-mJG7jNRX8jcOEzFyafZX1gb6k0-p24.jpg", "imageSha256": "5a4fcfc19a9dc258385bb9be50416945bc20a8f9960e9d2d13691a421a8473e4", "note": "Text transcribed from the figure/table on this page. Visual branch: stable patient with tenderness/abdominal wall contusion -> CT or US; CT gives definitive injury assessment in this concerning case.",
      questions: [
        "surgery-midterm-q0116",
      ]},
    {"sourceId": "11PY8Q-mJG7jNRX8jcOEzFyafZX1gb6k0", "page": 25, "relation": "direct", "quoteParts": ["Blunt abdominal", "trauma", "stable", "Abdominal/pelvic CT scan", "with IV Contrast"], "image": "lecture-media/surgery-445/11PY8Q-mJG7jNRX8jcOEzFyafZX1gb6k0-p25.jpg", "imageSha256": "fd3a03b2006c93ffa503556ec272afd1d6c5d5a607bc877f1a4fdd50303d6a9e", "note": "Text transcribed from the figure/table on this page. Visual stable/resuscitated branch goes to contrast CT. For positive FAST, the diagram explicitly distinguishes stabilized ->CT and persistently unstable ->operating room.",
      questions: [
        "batch-surgery-final-436-q1-s264", "surgery-midterm-q0119", "surgery-midterm-q0745",
      ]},
    {"sourceId": "11PY8Q-mJG7jNRX8jcOEzFyafZX1gb6k0", "page": 26, "relation": "direct", "quoteParts": ["Hard signs of arterial injury", "Hemodynamic instability?", "Yes", "Secure airway", "Direct pressure OR", "for neck exploration"], "image": "lecture-media/surgery-445/11PY8Q-mJG7jNRX8jcOEzFyafZX1gb6k0-p26.jpg", "imageSha256": "695ee7fe256954ee99bca04d25783665c5dc222b5337f3f54dc333c767ab0bce", "note": "Text transcribed from the figure/table on this page. Follow the Yes/hard-sign branch: secure airway and direct pressure while arranging operative exploration; local compression is the immediate bedside bleeding maneuver.",
      questions: [
        "batch-surgery-midterm-438-q2-s216", "batch-surgery-midterm-439-q3-s147", "batch-surgery-midterm-441-q18-s106",
        "surgery-midterm-q0112", "surgery-midterm-q0140", "surgery-midterm-q0142",
        "surgery-midterm-q0146",
      ]},
    {"sourceId": "11PY8Q-mJG7jNRX8jcOEzFyafZX1gb6k0", "page": 26, "relation": "direct", "quoteParts": ["Penetrating neck trauma", "Location of injury?", "Zone I", "CTA neck"], "image": "lecture-media/surgery-445/11PY8Q-mJG7jNRX8jcOEzFyafZX1gb6k0-p26.jpg", "imageSha256": "695ee7fe256954ee99bca04d25783665c5dc222b5337f3f54dc333c767ab0bce", "note": "Text transcribed from the figure/table on this page. The wound above the clavicle is a low-neck/ZoneI injury if penetrating the platysma; the shown algorithm supports CTA in a stable patient without hard signs. Wound depth is not supplied.",
      questions: [
        "batch-surgery-final-433-q2-s320", "surgery-midterm-q0188",
      ]},
    {"sourceId": "11PY8Q-mJG7jNRX8jcOEzFyafZX1gb6k0", "page": 28, "relation": "direct", "quoteParts": ["Hard Signs", "Airway Compromise", "Expanding or Pulsatile Hematoma", "Active, Brisk Bleeding"], "image": "lecture-media/surgery-445/11PY8Q-mJG7jNRX8jcOEzFyafZX1gb6k0-p28.jpg", "imageSha256": "6c301314171cd24d65a1eba16e794d25304056545cb5358c5d34e891187d5d64", "note": "Text transcribed from the figure/table on this page.",
      questions: [
        "batch-surgery-midterm-443-q29-s29", "surgery-midterm-q0771",
      ]},
    {"sourceId": "11PY8Q-mJG7jNRX8jcOEzFyafZX1gb6k0", "page": 28, "relation": "related", "quoteParts": ["Soft Signs", "Dysphagia", "Dysphonia", "Nonexpanding Hematoma"], "image": "lecture-media/surgery-445/11PY8Q-mJG7jNRX8jcOEzFyafZX1gb6k0-p28.jpg", "imageSha256": "6c301314171cd24d65a1eba16e794d25304056545cb5358c5d34e891187d5d64", "note": "Text transcribed from the figure/table on this page. Supports classification as soft signs only. It does not directly establish CTA for every stable symptomatic wound; lecturer p26 uses zone-based decisions and sends symptomatic ZoneII wounds to OR. Preserve clinical conditional wording and do not claim this slide proves blanket CTA.",
      questions: [
        "surgery-midterm-q0113",
      ]},
    {"sourceId": "11PY8Q-mJG7jNRX8jcOEzFyafZX1gb6k0", "page": 29, "relation": "direct", "quoteParts": ["A chest tube is sufficient to treat over 85% of chest injuries"], "image": "lecture-media/surgery-445/11PY8Q-mJG7jNRX8jcOEzFyafZX1gb6k0-p29.jpg", "imageSha256": "5661dba4e608299d1c80c73c6e99002eeedac91a157f62f5b7c09a67809eb841",
      questions: [
        "batch-surgery-final-431-q17-s406", "surgery-midterm-q0210",
      ]},
    {"sourceId": "11PY8Q-mJG7jNRX8jcOEzFyafZX1gb6k0", "page": 38, "relation": "direct", "quoteParts": ["Abdominal Trauma: Indications for Laparotomy", "Instability (blunt or penetrating)", "Peritonitis", "Evisceration"], "image": "lecture-media/surgery-445/11PY8Q-mJG7jNRX8jcOEzFyafZX1gb6k0-p38.jpg", "imageSha256": "702044d30c62b8c957d70d9b37b2efb988331ffe9c2611f96a99c92886b3d806", "note": "Apply the relevant listed indication to the actual stem: rebound/peritonitis, evisceration, or instability. Not all indications are present in every case.",
      questions: [
        "batch-surgery-final-433-q4-s322", "batch-surgery-final-442-q12-s12", "surgery-midterm-q0001",
        "surgery-midterm-q0114", "surgery-midterm-q0115", "surgery-midterm-q0126",
        "surgery-midterm-q0190",
      ]},
    {"sourceId": "14ONJdgC0SMtDG57WybK7J_Ze29BYjszc", "page": 7, "relation": "direct", "quoteParts": ["Diagnosis: • History • Physical Examination • Venous Duplex"], "image": "lecture-media/surgery-mid/14ONJdgC0SMtDG57WybK7J_Ze29BYjszc-007.jpg", "imageSha256": "b20590af84502e273e77a1c688579241256a43886bd542d75e6d575e709e5a3d",
      questions: [
        "batch-surgery-midterm-438-q74-s288", "batch-surgery-midterm-441-q46-s134", "surgery-midterm-q0917",
        "surgery-midterm-q0922", "surgery-midterm-q0924",
      ]},
    {"sourceId": "14ONJdgC0SMtDG57WybK7J_Ze29BYjszc", "page": 10, "relation": "related", "quoteParts": ["Duplex is the principal imaging test"], "image": "lecture-media/surgery-mid/14ONJdgC0SMtDG57WybK7J_Ze29BYjszc-010.jpg", "imageSha256": "4948fa804b29f51b3e0fd3b489172f18fabf7367f3dd6026574a3d3ab5bb31f4",
      questions: [
        "batch-surgery-midterm-442-q14-s60", "surgery-midterm-q0914",
      ]},
    {"sourceId": "14ONJdgC0SMtDG57WybK7J_Ze29BYjszc", "page": 16, "relation": "related", "quoteParts": ["Suspected acute compartment syndrome → emergent fasciotomy Do not wait for the late signs"], "image": "lecture-media/surgery-mid/14ONJdgC0SMtDG57WybK7J_Ze29BYjszc-016.jpg", "imageSha256": "de60d66f07bd79d29cd4dc20a9e38d42823419e0508af67a92863edf9c77fb8b",
      questions: [
        "batch-surgery-midterm-437-q37-s328", "surgery-midterm-q0881",
      ]},
    {"sourceId": "18JW7XzJqdEMzOgOlsJt_NL1U_ajqvkQM", "page": 3, "relation": "direct", "quoteParts": ["Non-Modifiable", "Male gender"], "image": "lecture-media/surgery-445/18JW7XzJqdEMzOgOlsJt_NL1U_ajqvkQM-p03.jpg", "imageSha256": "31e373361f9120f46322e4c199e7a17aea2b8e22fc2360bdba8ad8bfd8644027",
      questions: [
        "batch-surgery-final-442-q7-s7", "surgery-midterm-q0853",
      ]},
    {"sourceId": "18JW7XzJqdEMzOgOlsJt_NL1U_ajqvkQM", "page": 3, "relation": "related", "quoteParts": ["Elevated homocysteine"], "image": "lecture-media/surgery-445/18JW7XzJqdEMzOgOlsJt_NL1U_ajqvkQM-p03.jpg", "imageSha256": "31e373361f9120f46322e4c199e7a17aea2b8e22fc2360bdba8ad8bfd8644027", "note": "Hyperhomocysteinemia is a listed risk factor; family history in another option is also listed, so the wording does not establish uniqueness.",
      questions: [
        "batch-surgery-midterm-433-q38-s519", "surgery-midterm-q0894",
      ]},
    {"sourceId": "18JW7XzJqdEMzOgOlsJt_NL1U_ajqvkQM", "page": 3, "relation": "related", "quoteParts": ["Modifiable - Major Factors", "Smoking"], "image": "lecture-media/surgery-445/18JW7XzJqdEMzOgOlsJt_NL1U_ajqvkQM-p03.jpg", "imageSha256": "31e373361f9120f46322e4c199e7a17aea2b8e22fc2360bdba8ad8bfd8644027", "note": "Smoking is a listed major risk factor; this page does not prove that it is universally the single most important factor.",
      questions: [
        "batch-surgery-midterm-435-q40-s435", "batch-surgery-midterm-443-q38-s38", "batch-surgery-midterm-443-q41-s41",
        "surgery-midterm-q0843", "surgery-midterm-q0846", "surgery-midterm-q0889",
      ]},
    {"sourceId": "18JW7XzJqdEMzOgOlsJt_NL1U_ajqvkQM", "page": 5, "relation": "direct", "quoteParts": ["Not present at rest", "It is quichly relieved by resting", "It is repetitive, the patient will"], "image": "lecture-media/surgery-445/18JW7XzJqdEMzOgOlsJt_NL1U_ajqvkQM-p05.jpg", "imageSha256": "84ad2b9be4dfbea3fe0f9397589bab90171b1c0790dd9d762cf80a02c2af8ede",
      questions: [
        "batch-surgery-midterm-442-q25-s71", "surgery-midterm-444-gift-q32", "surgery-midterm-q0857",
        "surgery-midterm-q0876",
      ]},
    {"sourceId": "18JW7XzJqdEMzOgOlsJt_NL1U_ajqvkQM", "page": 5, "relation": "related", "quoteParts": ["Pain is relieved entirely by rest (not by bending forward or specific postures like in neurogenic claudication)."], "image": "lecture-media/surgery-445/18JW7XzJqdEMzOgOlsJt_NL1U_ajqvkQM-p05.jpg", "imageSha256": "84ad2b9be4dfbea3fe0f9397589bab90171b1c0790dd9d762cf80a02c2af8ede", "note": "The conflicting uphill/downhill and radiating-back clues do not establish a unique diagnosis; this passage supports the distinction only.",
      questions: [
        "batch-surgery-midterm-442-q18-s64", "surgery-midterm-q0131",
      ]},
    {"sourceId": "18JW7XzJqdEMzOgOlsJt_NL1U_ajqvkQM", "page": 6, "relation": "direct", "quoteParts": ["Aortoiliac arteries", "Common iliac disease may cause impotence."], "image": "lecture-media/surgery-445/18JW7XzJqdEMzOgOlsJt_NL1U_ajqvkQM-p06.jpg", "imageSha256": "369ecdd4f6bf0f53deb3a78c7eb4b4876aac60f7cbab537b1871e7f52db7e579", "note": "Claudication site plus erectile dysfunction supports aortoiliac inflow disease.",
      questions: [
        "batch-surgery-midterm-436-q58-s388", "batch-surgery-midterm-439-q61-s205", "batch-surgery-midterm-441-q41-s129",
        "surgery-midterm-q0015", "surgery-midterm-q0834", "surgery-midterm-q0865",
        "surgery-midterm-q0888",
      ]},
    {"sourceId": "18JW7XzJqdEMzOgOlsJt_NL1U_ajqvkQM", "page": 6, "relation": "direct", "quoteParts": ["Rest pain (continous pain)", "Ulceration - Gangrene"], "image": "lecture-media/surgery-445/18JW7XzJqdEMzOgOlsJt_NL1U_ajqvkQM-p06.jpg", "imageSha256": "369ecdd4f6bf0f53deb3a78c7eb4b4876aac60f7cbab537b1871e7f52db7e579",
      questions: [
        "batch-surgery-final-437-q28-s200", "batch-surgery-final-437-q88-s260", "batch-surgery-midterm-432-q36-s562",
        "surgery-midterm-q0880", "surgery-midterm-q0897", "surgery-source-437-final-q088",
      ]},
    {"sourceId": "18JW7XzJqdEMzOgOlsJt_NL1U_ajqvkQM", "page": 6, "relation": "related", "quoteParts": ["Calf:", "femoropopliteal", "arteries"], "image": "lecture-media/surgery-445/18JW7XzJqdEMzOgOlsJt_NL1U_ajqvkQM-p06.jpg", "imageSha256": "369ecdd4f6bf0f53deb3a78c7eb4b4876aac60f7cbab537b1871e7f52db7e579", "note": "Supports a femoropopliteal lesion; the recorded aortoiliac answer is not established by isolated calf symptoms.",
      questions: [
        "surgery-midterm-q0874",
      ]},
    {"sourceId": "18JW7XzJqdEMzOgOlsJt_NL1U_ajqvkQM", "page": 6, "relation": "related", "quoteParts": ["Calf:", "femoropopliteal", "arteries"], "image": "lecture-media/surgery-445/18JW7XzJqdEMzOgOlsJt_NL1U_ajqvkQM-p06.jpg", "imageSha256": "369ecdd4f6bf0f53deb3a78c7eb4b4876aac60f7cbab537b1871e7f52db7e579", "note": "The current lecture localizes calf claudication to the femoropopliteal segment; isolated calf pain does not identify popliteal rather than femoral disease.",
      questions: [
        "batch-surgery-final-442-q25-s25", "surgery-midterm-q0132",
      ]},
    {"sourceId": "18JW7XzJqdEMzOgOlsJt_NL1U_ajqvkQM", "page": 6, "relation": "related", "quoteParts": ["Exacerbated by lying down or elevation"], "image": "lecture-media/surgery-445/18JW7XzJqdEMzOgOlsJt_NL1U_ajqvkQM-p06.jpg", "imageSha256": "369ecdd4f6bf0f53deb3a78c7eb4b4876aac60f7cbab537b1871e7f52db7e579", "note": "Pain on elevation is an ischemic clue, but the incomplete source options do not establish neurogenic claudication.",
      questions: [
        "surgery-midterm-q0859",
      ]},
    {"sourceId": "18JW7XzJqdEMzOgOlsJt_NL1U_ajqvkQM", "page": 7, "relation": "direct", "quoteParts": ["Ankle/brachial pressure index should be recorded"], "image": "lecture-media/surgery-445/18JW7XzJqdEMzOgOlsJt_NL1U_ajqvkQM-p07.jpg", "imageSha256": "eb5e4eb4ece81aff701711ab021b2582a0e34c50d4835bcd1b7a3150cafe14c0",
      questions: [
        "batch-surgery-midterm-431-q30-s600", "batch-surgery-midterm-439-q64-s208", "surgery-midterm-q0868",
        "surgery-midterm-q0898",
      ]},
    {"sourceId": "18JW7XzJqdEMzOgOlsJt_NL1U_ajqvkQM", "page": 7, "relation": "related", "quoteParts": ["Ankle/brachial pressure index should be recorded"], "image": "lecture-media/surgery-445/18JW7XzJqdEMzOgOlsJt_NL1U_ajqvkQM-p07.jpg", "imageSha256": "eb5e4eb4ece81aff701711ab021b2582a0e34c50d4835bcd1b7a3150cafe14c0", "note": "Walking limitation without a clear claudication description does not identify a unique test; this is the PAD examination context.",
      questions: [
        "batch-surgery-midterm-443-q31-s31", "surgery-midterm-q0842",
      ]},
    {"sourceId": "18JW7XzJqdEMzOgOlsJt_NL1U_ajqvkQM", "page": 8, "relation": "direct", "quoteParts": [">1.3 is considered false positive, in patient with DM their vessels", "are calcified"], "image": "lecture-media/surgery-445/18JW7XzJqdEMzOgOlsJt_NL1U_ajqvkQM-p08.jpg", "imageSha256": "5127b9ade68c12370d18cc3c9918378178feeaaea484a45fcd33f7780df391ef", "note": "Supports noncompressible diabetic vessels and an unreliable high ABI.",
      questions: [
        "batch-surgery-final-430-q30-s467", "batch-surgery-midterm-438-q68-s282", "batch-surgery-midterm-442-q15-s61",
        "surgery-midterm-q0854", "surgery-midterm-q0873", "surgery-midterm-q0906",
      ]},
    {"sourceId": "18JW7XzJqdEMzOgOlsJt_NL1U_ajqvkQM", "page": 8, "relation": "direct", "quoteParts": ["Ankle Brachial Index (ABI) = <0.5", "Toe pressures = <30 mmHg"], "image": "lecture-media/surgery-445/18JW7XzJqdEMzOgOlsJt_NL1U_ajqvkQM-p08.jpg", "imageSha256": "5127b9ade68c12370d18cc3c9918378178feeaaea484a45fcd33f7780df391ef",
      questions: [
        "surgery-midterm-444-gift-q31",
      ]},
    {"sourceId": "18JW7XzJqdEMzOgOlsJt_NL1U_ajqvkQM", "page": 8, "relation": "related", "quoteParts": ["CBC, Electrolytes, Creatinine", "risk of", "having a chronic kidney disease"], "image": "lecture-media/surgery-445/18JW7XzJqdEMzOgOlsJt_NL1U_ajqvkQM-p08.jpg", "imageSha256": "5127b9ade68c12370d18cc3c9918378178feeaaea484a45fcd33f7780df391ef", "note": "Supports renal assessment in PAD; this passage does not directly discuss iodinated-contrast nephrotoxicity.",
      questions: [
        "batch-surgery-midterm-438-q65-s279", "batch-surgery-midterm-441-q47-s135", "surgery-midterm-q0863",
        "surgery-midterm-q0871",
      ]},
    {"sourceId": "18JW7XzJqdEMzOgOlsJt_NL1U_ajqvkQM", "page": 8, "relation": "related", "quoteParts": ["Toe pressures = <50 mmHg", "are calcified so it can't be be compressed enough"], "image": "lecture-media/surgery-445/18JW7XzJqdEMzOgOlsJt_NL1U_ajqvkQM-p08.jpg", "imageSha256": "5127b9ade68c12370d18cc3c9918378178feeaaea484a45fcd33f7780df391ef", "note": "Supports use of distal toe pressure when ankle measurements are unreliable, but does not explicitly define the toe-brachial ratio.",
      questions: [
        "batch-surgery-final-431-q41-s430", "surgery-midterm-q0900",
      ]},
    {"sourceId": "18JW7XzJqdEMzOgOlsJt_NL1U_ajqvkQM", "page": 9, "relation": "direct", "quoteParts": ["All patients should be strongly urged to comply with Best Medical Therapy (BMT):"], "image": "lecture-media/surgery-445/18JW7XzJqdEMzOgOlsJt_NL1U_ajqvkQM-p09.jpg", "imageSha256": "9122e5b4bd4de139e72ee4ee69ee70090b394c95aaa4efacf0febade69b64649",
      questions: [
        "surgery-midterm-444-gift-q37",
      ]},
    {"sourceId": "18JW7XzJqdEMzOgOlsJt_NL1U_ajqvkQM", "page": 9, "relation": "direct", "quoteParts": ["Cessation from smoking (most important)"], "image": "lecture-media/surgery-445/18JW7XzJqdEMzOgOlsJt_NL1U_ajqvkQM-p09.jpg", "imageSha256": "9122e5b4bd4de139e72ee4ee69ee70090b394c95aaa4efacf0febade69b64649",
      questions: [
        "batch-surgery-final-442-q29-s29", "batch-surgery-midterm-438-q77-s291", "surgery-midterm-q0858",
        "surgery-midterm-q0864", "surgery-midterm-q0870", "surgery-midterm-q0878",
      ]},
    {"sourceId": "18JW7XzJqdEMzOgOlsJt_NL1U_ajqvkQM", "page": 9, "relation": "direct", "quoteParts": ["Walking distance, Affords protection against cardiovascular events, Improves the", "quality of life and life expectancy"], "image": "lecture-media/surgery-445/18JW7XzJqdEMzOgOlsJt_NL1U_ajqvkQM-p09.jpg", "imageSha256": "9122e5b4bd4de139e72ee4ee69ee70090b394c95aaa4efacf0febade69b64649",
      questions: [
        "surgery-midterm-444-gift-q33",
      ]},
    {"sourceId": "18JW7XzJqdEMzOgOlsJt_NL1U_ajqvkQM", "page": 9, "relation": "related", "quoteParts": ["Cessation from smoking (most important)"], "image": "lecture-media/surgery-445/18JW7XzJqdEMzOgOlsJt_NL1U_ajqvkQM-p09.jpg", "imageSha256": "9122e5b4bd4de139e72ee4ee69ee70090b394c95aaa4efacf0febade69b64649", "note": "The stem says femoral vein thrombus despite an arterial claudication pattern. Smoking advice does not replace assessment of a true DVT.",
      questions: [
        "batch-surgery-midterm-436-q37-s367", "surgery-midterm-q0886",
      ]},
    {"sourceId": "18JW7XzJqdEMzOgOlsJt_NL1U_ajqvkQM", "page": 9, "relation": "related", "quoteParts": ["walking exercise program increases:", "Walking distance"], "image": "lecture-media/surgery-445/18JW7XzJqdEMzOgOlsJt_NL1U_ajqvkQM-p09.jpg", "imageSha256": "9122e5b4bd4de139e72ee4ee69ee70090b394c95aaa4efacf0febade69b64649", "note": "Supports functional walking assessment; this is not a direct protocol for an exercise diagnostic test.",
      questions: [
        "batch-surgery-final-431-q42-s431", "surgery-midterm-q0901",
      ]},
    {"sourceId": "18JW7XzJqdEMzOgOlsJt_NL1U_ajqvkQM", "page": 10, "relation": "related", "quoteParts": ["Indications for Interventions Are:", "Does the patient have", "pain at rest or wound? yes,", "interven. No, BMT."], "image": "lecture-media/surgery-445/18JW7XzJqdEMzOgOlsJt_NL1U_ajqvkQM-p10.jpg", "imageSha256": "e4b39a7150fea5ba9d6d7f8a54a1f00e7e72389941d5f95b4f8548793d6bb6a2", "note": "The original options are malformed; an arterial obstruction alone is not a complete intervention indication.",
      questions: [
        "batch-surgery-midterm-443-q43-s43", "surgery-midterm-q0848",
      ]},
    {"sourceId": "18JW7XzJqdEMzOgOlsJt_NL1U_ajqvkQM", "page": 10, "relation": "related", "quoteParts": ["The lesion is identified (Critical arterial stenosis)", "A balloon “angioplasty catheter” is inserted and inflated"], "image": "lecture-media/surgery-445/18JW7XzJqdEMzOgOlsJt_NL1U_ajqvkQM-p10.jpg", "imageSha256": "e4b39a7150fea5ba9d6d7f8a54a1f00e7e72389941d5f95b4f8548793d6bb6a2", "note": "The passage demonstrates endovascular imaging/intervention in one procedure; it does not compare all listed diagnostic modalities.",
      questions: [
        "batch-surgery-midterm-441-q44-s132", "surgery-midterm-q0862",
      ]},
    {"sourceId": "18JW7XzJqdEMzOgOlsJt_NL1U_ajqvkQM", "page": 12, "relation": "direct", "quoteParts": ["Loss of function is the most important feature of acute", "limb ischaemia and denotes a threatened limb"], "image": "lecture-media/surgery-445/18JW7XzJqdEMzOgOlsJt_NL1U_ajqvkQM-p12.jpg", "imageSha256": "91cebaf1e88eebc4172fe297dfc44f4073ead05b598ed8dae70469ef6472d2c4", "note": "Paresthesia and paralysis, rather than absent pulse alone, indicate a threatened limb.",
      questions: [
        "batch-surgery-midterm-443-q39-s39", "surgery-midterm-q0837", "surgery-midterm-q0844",
      ]},
    {"sourceId": "18JW7XzJqdEMzOgOlsJt_NL1U_ajqvkQM", "page": 12, "relation": "direct", "quoteParts": ["nonfixed mottling", "At this stage, the limb is", "salvageable"], "image": "lecture-media/surgery-445/18JW7XzJqdEMzOgOlsJt_NL1U_ajqvkQM-p12.jpg", "imageSha256": "91cebaf1e88eebc4172fe297dfc44f4073ead05b598ed8dae70469ef6472d2c4",
      questions: [
        "surgery-midterm-444-gift-q36",
      ]},
    {"sourceId": "18JW7XzJqdEMzOgOlsJt_NL1U_ajqvkQM", "page": 13, "relation": "direct", "quoteParts": ["Acute embolic occlusion of the aortic", "bifurcation (saddle embolus)", "May also present with paraplegia"], "image": "lecture-media/surgery-445/18JW7XzJqdEMzOgOlsJt_NL1U_ajqvkQM-p13.jpg", "imageSha256": "9098e3ad27da252dd342b749dea91bcef0b0e84cbbf63002b32ea91e853f83a1",
      questions: [
        "surgery-midterm-444-gift-q34",
      ]},
    {"sourceId": "18JW7XzJqdEMzOgOlsJt_NL1U_ajqvkQM", "page": 13, "relation": "related", "quoteParts": ["Femoral embolus is associated with"], "image": "lecture-media/surgery-445/18JW7XzJqdEMzOgOlsJt_NL1U_ajqvkQM-p13.jpg", "imageSha256": "9098e3ad27da252dd342b749dea91bcef0b0e84cbbf63002b32ea91e853f83a1", "note": "The current lecture does not establish the most common embolus location; retain the older more specific source as additional evidence.",
      questions: [
        "batch-surgery-final-430-q29-s466", "surgery-midterm-q0905",
      ]},
    {"sourceId": "18JW7XzJqdEMzOgOlsJt_NL1U_ajqvkQM", "page": 14, "relation": "direct", "quoteParts": ["Obvious source of emboli (arterial fibrillation,", "myocardial infarction)", "Sudden onset (hours to days)"], "image": "lecture-media/surgery-445/18JW7XzJqdEMzOgOlsJt_NL1U_ajqvkQM-p14.jpg", "imageSha256": "a0e964ea291d9871849d31ab66947da7cd0d4de0c1819e9eeea7a8b3b69fe5cf",
      questions: [
        "surgery-midterm-444-gift-q38",
      ]},
    {"sourceId": "18JW7XzJqdEMzOgOlsJt_NL1U_ajqvkQM", "page": 14, "relation": "direct", "quoteParts": ["The patient proceeds for embolectomy"], "image": "lecture-media/surgery-445/18JW7XzJqdEMzOgOlsJt_NL1U_ajqvkQM-p14.jpg", "imageSha256": "a0e964ea291d9871849d31ab66947da7cd0d4de0c1819e9eeea7a8b3b69fe5cf", "note": "The embolic pattern needs urgent vascular intervention; prompt anticoagulation accompanies urgent assessment and must not become a wait-and-reassess delay.",
      questions: [
        "batch-surgery-midterm-432-q32-s558", "surgery-midterm-q0896",
      ]},
    {"sourceId": "18JW7XzJqdEMzOgOlsJt_NL1U_ajqvkQM", "page": 14, "relation": "related", "quoteParts": ["If ischemia is complete", "The patient proceeds for embolectomy"], "image": "lecture-media/surgery-445/18JW7XzJqdEMzOgOlsJt_NL1U_ajqvkQM-p14.jpg", "imageSha256": "a0e964ea291d9871849d31ab66947da7cd0d4de0c1819e9eeea7a8b3b69fe5cf", "note": "The original question asks what to do next; urgent revascularization does not replace initial heparin. Existing explanation should remain.",
      questions: [
        "batch-surgery-final-436-q34-s297", "surgery-midterm-q0828",
      ]},
    {"sourceId": "18JW7XzJqdEMzOgOlsJt_NL1U_ajqvkQM", "page": 14, "relation": "related", "quoteParts": ["Obvious source of emboli (arterial fibrillation,", "myocardial infarction)"], "image": "lecture-media/surgery-445/18JW7XzJqdEMzOgOlsJt_NL1U_ajqvkQM-p14.jpg", "imageSha256": "a0e964ea291d9871849d31ab66947da7cd0d4de0c1819e9eeea7a8b3b69fe5cf", "note": "Identifies cardiac embolic sources, but does not quantify which source is most common.",
      questions: [
        "batch-surgery-final-430-q34-s471", "surgery-midterm-q0908",
      ]},
    {"sourceId": "18JW7XzJqdEMzOgOlsJt_NL1U_ajqvkQM", "page": 14, "relation": "related", "quoteParts": ["Obvious source of emboli (arterial fibrillation,", "myocardial infarction)", "Sudden onset (hours to days)"], "image": "lecture-media/surgery-445/18JW7XzJqdEMzOgOlsJt_NL1U_ajqvkQM-p14.jpg", "imageSha256": "a0e964ea291d9871849d31ab66947da7cd0d4de0c1819e9eeea7a8b3b69fe5cf", "note": "The clinical pattern supports acute ischemia; without AF or another source the stem does not uniquely prove cardiac embolism.",
      questions: [
        "batch-surgery-midterm-443-q45-s45", "surgery-midterm-q0850",
      ]},
    {"sourceId": "18JW7XzJqdEMzOgOlsJt_NL1U_ajqvkQM", "page": 14, "relation": "related", "quoteParts": ["The patient proceeds for embolectomy"], "image": "lecture-media/surgery-445/18JW7XzJqdEMzOgOlsJt_NL1U_ajqvkQM-p14.jpg", "imageSha256": "a0e964ea291d9871849d31ab66947da7cd0d4de0c1819e9eeea7a8b3b69fe5cf", "note": "Applies to complete acute ischemia; the abbreviated case does not establish embolic cause or tissue viability. It is not a reason to omit initial anticoagulation.",
      questions: [
        "batch-surgery-midterm-443-q46-s46", "surgery-midterm-q0851",
      ]},
    {"sourceId": "18JW7XzJqdEMzOgOlsJt_NL1U_ajqvkQM", "page": 15, "relation": "direct", "quoteParts": ["Compartment syndrome (local)", "There is swelling and", "pain on squeezing the", "calf muscle or moving", "the ankle"], "image": "lecture-media/surgery-445/18JW7XzJqdEMzOgOlsJt_NL1U_ajqvkQM-p15.jpg", "imageSha256": "dce302c85bc9713ffe2a91fda80674c3658548588c757aeb2c4ab443acce5c3a",
      questions: [
        "batch-surgery-midterm-436-q34-s364", "surgery-midterm-q0883",
      ]},
    {"sourceId": "18JW7XzJqdEMzOgOlsJt_NL1U_ajqvkQM", "page": 15, "relation": "direct", "quoteParts": ["compartment syndrome (>25mmHg)"], "image": "lecture-media/surgery-445/18JW7XzJqdEMzOgOlsJt_NL1U_ajqvkQM-p15.jpg", "imageSha256": "dce302c85bc9713ffe2a91fda80674c3658548588c757aeb2c4ab443acce5c3a", "note": "This is the historical numerical teaching in this lecture; the current venous lecture emphasizes clinical signs rather than a single cutoff.",
      questions: [
        "surgery-midterm-q0838",
      ]},
    {"sourceId": "18JW7XzJqdEMzOgOlsJt_NL1U_ajqvkQM", "page": 15, "relation": "related", "quoteParts": ["Palpable pedal pulses do", "not exclude", "compartment syndrome", "compartment syndrome", "(>25mmHg)"], "image": "lecture-media/surgery-445/18JW7XzJqdEMzOgOlsJt_NL1U_ajqvkQM-p15.jpg", "imageSha256": "dce302c85bc9713ffe2a91fda80674c3658548588c757aeb2c4ab443acce5c3a", "note": "The available pulse and redness findings do not allow the exact pressure to be inferred; 50 mmHg is a concerning offered value.",
      questions: [
        "batch-surgery-final-442-q37-s37", "surgery-midterm-q0915",
      ]},
    {"sourceId": "18JW7XzJqdEMzOgOlsJt_NL1U_ajqvkQM", "page": 15, "relation": "related", "quoteParts": ["Reperfusion injur y (systemic)", "potassium and myoglobin released from reperfused tissue"], "image": "lecture-media/surgery-445/18JW7XzJqdEMzOgOlsJt_NL1U_ajqvkQM-p15.jpg", "imageSha256": "dce302c85bc9713ffe2a91fda80674c3658548588c757aeb2c4ab443acce5c3a", "note": "Supports reperfusion-mediated muscle injury; it does not establish rhabdomyolysis as the most common complication in every treated patient.",
      questions: [
        "batch-surgery-midterm-443-q42-s42", "surgery-midterm-q0847",
      ]},
    {"sourceId": "18JW7XzJqdEMzOgOlsJt_NL1U_ajqvkQM", "page": 16, "relation": "direct", "quoteParts": ["his right femoral pulse is normal, but his right popliteal and", "pedal pulses are absent", "Femoropopliteal segment"], "image": "lecture-media/surgery-445/18JW7XzJqdEMzOgOlsJt_NL1U_ajqvkQM-p16.jpg", "imageSha256": "363dd3b31220947c5710b6409ee2bfc5d5619f3c1c0f6cae3e03d5859c598c34",
      questions: [
        "batch-surgery-midterm-439-q62-s206", "surgery-midterm-q0866",
      ]},
    {"sourceId": "1BHk79CYo1nVLL2P7pEheWCpBjyVdFSmG", "page": 6, "relation": "related", "quoteParts": ["sputum for acid- fast bacilli"], "image": "lecture-media/surgery-445/1BHk79CYo1nVLL2P7pEheWCpBjyVdFSmG-p06.jpg", "imageSha256": "4b8a5c7e63be584f363c3c18e8d737fa5126b2251e20f6c8a41e555ec4a96ea9", "note": "Supports TB sputum testing in the differential, not all three tests or the claim that this is always the first investigation for an abscess.",
      questions: [
        "batch-surgery-midterm-438-q32-s246", "batch-surgery-midterm-439-q52-s196", "surgery-midterm-444-gift-q28",
        "surgery-midterm-q0731",
      ]},
    {"sourceId": "1BHk79CYo1nVLL2P7pEheWCpBjyVdFSmG", "page": 7, "relation": "related", "quoteParts": ["Sudden", "Pneumothorax"], "image": "lecture-media/surgery-445/1BHk79CYo1nVLL2P7pEheWCpBjyVdFSmG-p07.jpg", "imageSha256": "e23899dfaf6373131b460201916c638c98e276a8c7f0180a28513c31c07950bf", "note": "Supports sudden breathlessness due to pneumothorax; it does not directly state a chest-drain indication or establish tension physiology.",
      questions: [
        "batch-surgery-final-434-q20-s317", "surgery-midterm-q0754",
      ]},
    {"sourceId": "1BHk79CYo1nVLL2P7pEheWCpBjyVdFSmG", "page": 8, "relation": "direct", "quoteParts": ["III", "Marked limitation; less than ordinary", "activity causes symptoms"], "image": "lecture-media/surgery-445/1BHk79CYo1nVLL2P7pEheWCpBjyVdFSmG-p08.jpg", "imageSha256": "c9b25b1536226e11c304464f7501aa0b2088b5c2db92e052ed997e3d2f0accaa",
      questions: [
        "batch-surgery-midterm-437-q35-s326", "surgery-midterm-q0826",
      ]},
    {"sourceId": "1BHk79CYo1nVLL2P7pEheWCpBjyVdFSmG", "page": 10, "relation": "direct", "quoteParts": ["Hyperresonance, absent breath sounds, trachea pushed away, low blood pressure", "Tension pneumothorax"], "image": "lecture-media/surgery-445/1BHk79CYo1nVLL2P7pEheWCpBjyVdFSmG-p10.jpg", "imageSha256": "ba1dda0dbfd84a5d7108753438662ed1d3c5722091a65bdf3d1f1678d39a0199",
      questions: [
        "batch-surgery-final-436-q2-s265", "batch-surgery-final-437-q34-s206", "batch-surgery-final-437-q5-s177",
        "batch-surgery-final-442-q6-s6", "surgery-midterm-q0723", "surgery-midterm-q0738",
        "surgery-midterm-q0741", "surgery-midterm-q0746",
      ]},
    {"sourceId": "1BHk79CYo1nVLL2P7pEheWCpBjyVdFSmG", "page": 10, "relation": "related", "quoteParts": ["Diagnose it clinically and decompress at once. Do not wait for an X-ray."], "image": "lecture-media/surgery-445/1BHk79CYo1nVLL2P7pEheWCpBjyVdFSmG-p10.jpg", "imageSha256": "ba1dda0dbfd84a5d7108753438662ed1d3c5722091a65bdf3d1f1678d39a0199", "note": "Directly supports immediate decompression. It does not specify the definitive chest-drain insertion step in these choices.",
      questions: [
        "batch-surgery-final-437-q37-s209", "batch-surgery-final-437-q6-s178", "surgery-midterm-q0739",
        "surgery-midterm-q0742",
      ]},
    {"sourceId": "1BHk79CYo1nVLL2P7pEheWCpBjyVdFSmG", "page": 15, "relation": "related", "quoteParts": ["Immediate needle decompression of the right chest"], "image": "lecture-media/surgery-445/1BHk79CYo1nVLL2P7pEheWCpBjyVdFSmG-p15.jpg", "imageSha256": "d46a7d01f92d944e80a117fe573f45de85f4ddbd6092e2f6950a8b9986cefe13", "note": "Supports decompression, but not the exact intercostal/midclavicular site in the Gift options.",
      questions: [
        "surgery-midterm-q0728",
      ]},
    {"sourceId": "1Bar3aLYkoEb35LViqQCjPVo7hfX54fzu", "page": 3, "relation": "direct", "quoteParts": ["Blood delivered to lung tissue via the bronchiole arteries."], "image": "lecture-media/surgery-mid/1Bar3aLYkoEb35LViqQCjPVo7hfX54fzu-003.jpg", "imageSha256": "bebca60bd6cb9e60ed0b4f17c6cc0fd21b6b46d83df87ef1688e3b13950671ae",
      questions: [
        "surgery-midterm-q0714",
      ]},
    {"sourceId": "1Bar3aLYkoEb35LViqQCjPVo7hfX54fzu", "page": 4, "relation": "direct", "quoteParts": ["Because it is wider, more vertical, and more directly continuous with the trachea."], "image": "lecture-media/surgery-mid/1Bar3aLYkoEb35LViqQCjPVo7hfX54fzu-004.jpg", "imageSha256": "c993975289d8b3e95c0d981cacbdbdcf626212fcea8b69e261f352362ce64d40",
      questions: [
        "surgery-midterm-q0716",
      ]},
    {"sourceId": "1Bar3aLYkoEb35LViqQCjPVo7hfX54fzu", "page": 4, "relation": "related", "quoteParts": ["The posterior membranous part spares the esophagus behind it"], "image": "lecture-media/surgery-mid/1Bar3aLYkoEb35LViqQCjPVo7hfX54fzu-004.jpg", "imageSha256": "c993975289d8b3e95c0d981cacbdbdcf626212fcea8b69e261f352362ce64d40",
      questions: [
        "surgery-midterm-q0715",
      ]},
    {"sourceId": "1Bar3aLYkoEb35LViqQCjPVo7hfX54fzu", "page": 5, "relation": "direct", "quoteParts": ["Although benign, its mediastinal location can lead to: Compression of the major airways Infection Hemorrhage Stridor Dysphagia"], "image": "lecture-media/surgery-mid/1Bar3aLYkoEb35LViqQCjPVo7hfX54fzu-005.jpg", "imageSha256": "997327cf6e146faa0fbd9684fa104eaeb12a5c6b8fa23caad86ed17544df0453",
      questions: [
        "surgery-midterm-q0718",
      ]},
    {"sourceId": "1Bar3aLYkoEb35LViqQCjPVo7hfX54fzu", "page": 5, "relation": "direct", "quoteParts": ["perform a thoracotomy, and remove the diseased lobe."], "image": "lecture-media/surgery-mid/1Bar3aLYkoEb35LViqQCjPVo7hfX54fzu-005.jpg", "imageSha256": "997327cf6e146faa0fbd9684fa104eaeb12a5c6b8fa23caad86ed17544df0453",
      questions: [
        "surgery-midterm-q0717",
      ]},
    {"sourceId": "1Bar3aLYkoEb35LViqQCjPVo7hfX54fzu", "page": 6, "relation": "direct", "quoteParts": ["5. Rupture towards the pleural cavity with resulting empyema"], "image": "lecture-media/surgery-mid/1Bar3aLYkoEb35LViqQCjPVo7hfX54fzu-006.jpg", "imageSha256": "f49289e6af033efcdf507a220ef2ba3a144e8f2597eb57f636c92c84e2e1b080",
      questions: [
        "surgery-midterm-q0719",
      ]},
    {"sourceId": "1Bar3aLYkoEb35LViqQCjPVo7hfX54fzu", "page": 6, "relation": "direct", "quoteParts": ["Indications Failure of the Medical treatment Patient with localized disease Cystic type Non-Perfused, in the VQ Scan"], "image": "lecture-media/surgery-mid/1Bar3aLYkoEb35LViqQCjPVo7hfX54fzu-006.jpg", "imageSha256": "f49289e6af033efcdf507a220ef2ba3a144e8f2597eb57f636c92c84e2e1b080",
      questions: [
        "batch-surgery-midterm-438-q35-s249", "batch-surgery-midterm-442-q8-s54", "surgery-midterm-q0720",
        "surgery-midterm-q0724", "surgery-midterm-q0737",
      ]},
    {"sourceId": "1Bar3aLYkoEb35LViqQCjPVo7hfX54fzu", "page": 6, "relation": "related", "quoteParts": ["Bronchial dilatation, Two types, cystic and cylindrical Causes Congenital Bilateral and scattered Infection"], "image": "lecture-media/surgery-mid/1Bar3aLYkoEb35LViqQCjPVo7hfX54fzu-006.jpg", "imageSha256": "f49289e6af033efcdf507a220ef2ba3a144e8f2597eb57f636c92c84e2e1b080", "note": "The quoted definition/causes do not explicitly establish the retained foreign-body obstruction in this case.",
      questions: [
        "batch-surgery-midterm-433-q37-s518", "surgery-midterm-q0757",
      ]},
    {"sourceId": "1Bar3aLYkoEb35LViqQCjPVo7hfX54fzu", "page": 6, "relation": "related", "quoteParts": ["Indications Failure of the Medical treatment Patient with localized disease Cystic type Non-Perfused, in the VQ Scan"], "image": "lecture-media/surgery-mid/1Bar3aLYkoEb35LViqQCjPVo7hfX54fzu-006.jpg", "imageSha256": "f49289e6af033efcdf507a220ef2ba3a144e8f2597eb57f636c92c84e2e1b080",
      questions: [
        "batch-surgery-midterm-438-q34-s248", "surgery-midterm-q0736",
      ]},
    {"sourceId": "1Bar3aLYkoEb35LViqQCjPVo7hfX54fzu", "page": 6, "relation": "related", "quoteParts": ["The presence of pus in the plural cavity is called empayema"], "image": "lecture-media/surgery-mid/1Bar3aLYkoEb35LViqQCjPVo7hfX54fzu-006.jpg", "imageSha256": "f49289e6af033efcdf507a220ef2ba3a144e8f2597eb57f636c92c84e2e1b080", "note": "Matches the purulent pleural collection concept; the initial parapneumonic course remains important.",
      questions: [
        "surgery-midterm-444-gift-q30",
      ]},
    {"sourceId": "1Bar3aLYkoEb35LViqQCjPVo7hfX54fzu", "page": 6, "relation": "related", "quoteParts": ["Treatment", "Antibiotics", "Drainage", "Pulmonary resection."], "image": "lecture-media/surgery-mid/1Bar3aLYkoEb35LViqQCjPVo7hfX54fzu-006.jpg", "imageSha256": "f49289e6af033efcdf507a220ef2ba3a144e8f2597eb57f636c92c84e2e1b080", "note": "Lists management choices but does not establish a mandatory resection threshold of 6 cm.",
      questions: [
        "surgery-midterm-q0082",
      ]},
    {"sourceId": "1Bar3aLYkoEb35LViqQCjPVo7hfX54fzu", "page": 6, "relation": "related", "quoteParts": ["Treatment Antibiotics Drainage Internal External Pulmonary resection."], "image": "lecture-media/surgery-mid/1Bar3aLYkoEb35LViqQCjPVo7hfX54fzu-006.jpg", "imageSha256": "f49289e6af033efcdf507a220ef2ba3a144e8f2597eb57f636c92c84e2e1b080",
      questions: [
        "batch-surgery-final-442-q13-s13", "surgery-midterm-q0727",
      ]},
    {"sourceId": "1Bar3aLYkoEb35LViqQCjPVo7hfX54fzu", "page": 8, "relation": "related", "quoteParts": ["Distal (paraneoplastic syndrome) results in hypersecretions of: Parathyroid Like Hormone"], "image": "lecture-media/surgery-mid/1Bar3aLYkoEb35LViqQCjPVo7hfX54fzu-008.jpg", "imageSha256": "263449397e5ed7ac061de6833dfaa9c2402e4426b121a655e338cf31554b3c48", "note": "The paraneoplastic mechanism supports lung malignancy but does not uniquely identify histology from the shortened stem.",
      questions: [
        "batch-surgery-midterm-435-q38-s433", "surgery-midterm-q0752",
      ]},
    {"sourceId": "1Bar3aLYkoEb35LViqQCjPVo7hfX54fzu", "page": 8, "relation": "related", "quoteParts": ["Distal (paraneoplastic syndrome) results in hypersecretions of: Parathyroid Like Hormone"], "image": "lecture-media/surgery-mid/1Bar3aLYkoEb35LViqQCjPVo7hfX54fzu-008.jpg", "imageSha256": "263449397e5ed7ac061de6833dfaa9c2402e4426b121a655e338cf31554b3c48", "note": "The quoted PTH-like hormone mechanism supports hypercalcemia but does not rank urinary retention or every rare presentation.",
      questions: [
        "batch-surgery-midterm-442-q11-s57", "surgery-midterm-q0726",
      ]},
    {"sourceId": "1Bar3aLYkoEb35LViqQCjPVo7hfX54fzu", "page": 9, "relation": "direct", "quoteParts": ["CT scan chest , abdomen ,pelvis with IV contrast → GOLDEN STANDARD + staging the tumor"], "image": "lecture-media/surgery-mid/1Bar3aLYkoEb35LViqQCjPVo7hfX54fzu-009.jpg", "imageSha256": "489463151cf642d925abfc1c34bf12665c825dfba505231f3a5ba9859607447b",
      questions: [
        "batch-surgery-final-437-q14-s186", "batch-surgery-final-437-q53-s225", "batch-surgery-midterm-442-q9-s55",
        "surgery-midterm-q0725", "surgery-midterm-q0740", "surgery-midterm-q0744",
      ]},
    {"sourceId": "1Bar3aLYkoEb35LViqQCjPVo7hfX54fzu", "page": 9, "relation": "direct", "quoteParts": ["SCLC (Small Cell Lung Carcinoma) Remember that it has very poor prognosis Chemotherapy , Radiotherapy"], "image": "lecture-media/surgery-mid/1Bar3aLYkoEb35LViqQCjPVo7hfX54fzu-009.jpg", "imageSha256": "489463151cf642d925abfc1c34bf12665c825dfba505231f3a5ba9859607447b",
      questions: [
        "surgery-midterm-q0721",
      ]},
    {"sourceId": "1Bar3aLYkoEb35LViqQCjPVo7hfX54fzu", "page": 9, "relation": "related", "quoteParts": ["CT scan chest , abdomen ,pelvis with IV contrast → GOLDEN STANDARD + staging the tumor"], "image": "lecture-media/surgery-mid/1Bar3aLYkoEb35LViqQCjPVo7hfX54fzu-009.jpg", "imageSha256": "489463151cf642d925abfc1c34bf12665c825dfba505231f3a5ba9859607447b",
      questions: [
        "batch-surgery-midterm-432-q34-s560", "surgery-midterm-q0761",
      ]},
    {"sourceId": "1Bar3aLYkoEb35LViqQCjPVo7hfX54fzu", "page": 9, "relation": "related", "quoteParts": ["CT scan chest , abdomen ,pelvis with IV contrast → GOLDEN STANDARD + staging the tumor"], "image": "lecture-media/surgery-mid/1Bar3aLYkoEb35LViqQCjPVo7hfX54fzu-009.jpg", "imageSha256": "489463151cf642d925abfc1c34bf12665c825dfba505231f3a5ba9859607447b", "note": "This quote supports staging CT but does not by itself establish the best treatment approach in all NSCLC stages.",
      questions: [
        "batch-surgery-midterm-439-q51-s195", "surgery-midterm-q0734",
      ]},
    {"sourceId": "1Bar3aLYkoEb35LViqQCjPVo7hfX54fzu", "page": 10, "relation": "direct", "quoteParts": ["Anterior Mediastinum (5 T’s) Most common Thymus - thymoma"], "image": "lecture-media/surgery-mid/1Bar3aLYkoEb35LViqQCjPVo7hfX54fzu-010.jpg", "imageSha256": "169dfe1a35850233232bb183ef3764374a59008daf9cbf2abe1872680590a525",
      questions: [
        "batch-surgery-midterm-435-q37-s432", "surgery-midterm-q0751",
      ]},
    {"sourceId": "1Bar3aLYkoEb35LViqQCjPVo7hfX54fzu", "page": 10, "relation": "direct", "quoteParts": ["Posterior Mediastinum (Neurogenic) originating from around the vertebrae"], "image": "lecture-media/surgery-mid/1Bar3aLYkoEb35LViqQCjPVo7hfX54fzu-010.jpg", "imageSha256": "169dfe1a35850233232bb183ef3764374a59008daf9cbf2abe1872680590a525",
      questions: [
        "batch-surgery-midterm-436-q30-s361", "batch-surgery-midterm-439-q40-s184", "surgery-midterm-q0732",
        "surgery-midterm-q0749",
      ]},
    {"sourceId": "1Bar3aLYkoEb35LViqQCjPVo7hfX54fzu", "page": 11, "relation": "direct", "quoteParts": ["Systemic effect: Myasthenia gravis is the commonest 40-50%."], "image": "lecture-media/surgery-mid/1Bar3aLYkoEb35LViqQCjPVo7hfX54fzu-011.jpg", "imageSha256": "f82ea4eaa9d9cd8cc5162a65232a7473310ad0735dadd6cfbd942aee21c027d3",
      questions: [
        "surgery-midterm-q0722",
      ]},
    {"sourceId": "1BmNLoeh_sh3PP0R64PYeVVAB1IRjOhBr", "page": 2, "relation": "direct", "quoteParts": ["Artery: Superior mesenteric artery (SMA)", "Extent: Duodenum distal to ampulla to proximal 2/3 transverse colon"], "image": "lecture-media/surgery-445/1BmNLoeh_sh3PP0R64PYeVVAB1IRjOhBr-p02.jpg", "imageSha256": "9349c005d1d2c3ddd89f4347416560f52b349072fa530e2e863c84235c560fdf",
      questions: [
        "batch-surgery-final-438-q32-s154", "batch-surgery-final-439-q14-s81", "surgery-midterm-q0628",
        "surgery-midterm-q0629",
      ]},
    {"sourceId": "1BmNLoeh_sh3PP0R64PYeVVAB1IRjOhBr", "page": 2, "relation": "related", "quoteParts": ["Artery: Superior mesenteric artery (SMA)", "Extent: Duodenum distal to ampulla to proximal 2/3 transverse colon"], "image": "lecture-media/surgery-445/1BmNLoeh_sh3PP0R64PYeVVAB1IRjOhBr-p02.jpg", "imageSha256": "9349c005d1d2c3ddd89f4347416560f52b349072fa530e2e863c84235c560fdf", "note": "Supports the arterial territory; AF as an embolic risk factor is not taught in this passage.",
      questions: [
        "surgery-midterm-q0841",
      ]},
    {"sourceId": "1BmNLoeh_sh3PP0R64PYeVVAB1IRjOhBr", "page": 2, "relation": "related", "quoteParts": ["Artery: Superior mesenteric artery (SMA)", "Extent: Duodenum distal to ampulla to proximal 2/3 transverse colon", "Ileocolic artery"], "image": "lecture-media/surgery-445/1BmNLoeh_sh3PP0R64PYeVVAB1IRjOhBr-p02.jpg", "imageSha256": "9349c005d1d2c3ddd89f4347416560f52b349072fa530e2e863c84235c560fdf", "note": "Current445 supports midgut/SMA/ileocolic anatomy but does not explicitly name the appendicular arterial branch; the complete upstream conclusion remains anatomical reasoning.",
      questions: [
        "batch-surgery-final-439-q47-s114", "surgery-midterm-q0512", "surgery-midterm-q0513",
      ]},
    {"sourceId": "1BmNLoeh_sh3PP0R64PYeVVAB1IRjOhBr", "page": 3, "relation": "related", "quoteParts": ["Both are classic sites of ischaemic colitis after hypotension."], "image": "lecture-media/surgery-445/1BmNLoeh_sh3PP0R64PYeVVAB1IRjOhBr-p03.jpg", "imageSha256": "bfe51453f26ec6f0218eeba280a285bc92b4ca5d77becd96b5b886032bd25527", "note": "Supports ischemic-colitis mechanism; the specific painful bleeding presentation is interpreted clinically.",
      questions: [
        "batch-surgery-midterm-433-q12-s493", "surgery-midterm-q0644",
      ]},
    {"sourceId": "1BmNLoeh_sh3PP0R64PYeVVAB1IRjOhBr", "page": 3, "relation": "related", "quoteParts": ["Both are classic sites of ischaemic colitis after hypotension.", "Griffiths' point: splenic flexure, between the SMA (middle colic) and IMA (left colic) territories."], "image": "lecture-media/surgery-445/1BmNLoeh_sh3PP0R64PYeVVAB1IRjOhBr-p03.jpg", "imageSha256": "bfe51453f26ec6f0218eeba280a285bc92b4ca5d77becd96b5b886032bd25527", "note": "Supports hypoperfusion/ischemic-colitis mechanism; the sudden pain and bloody diarrhea diagnosis comes from the case pattern.",
      questions: [
        "batch-surgery-final-442-q14-s14", "surgery-midterm-q0507",
      ]},
    {"sourceId": "1BmNLoeh_sh3PP0R64PYeVVAB1IRjOhBr", "page": 4, "relation": "direct", "quoteParts": ["By auscultation: Very Hypoactive, no sound can be heard", "By auscultation: Hyperactive or exaggerated Bowel sounds at the early stages and at the late stages it will be hypoactive"], "image": "lecture-media/surgery-445/1BmNLoeh_sh3PP0R64PYeVVAB1IRjOhBr-p04.jpg", "imageSha256": "ac7c28e6afc01b0047848f6d28c3fe4b232007eac0c7b940155bd5b992ee2201",
      questions: [
        "surgery-midterm-q0572",
      ]},
    {"sourceId": "1BmNLoeh_sh3PP0R64PYeVVAB1IRjOhBr", "page": 5, "relation": "direct", "quoteParts": ["Obstructed at two points", "Pressure builds inside it", "A closed loop cannot vent pressure builds perforation"], "image": "lecture-media/surgery-445/1BmNLoeh_sh3PP0R64PYeVVAB1IRjOhBr-p05.jpg", "imageSha256": "fe3632ef6e336c3fa399052c90494a2726bd32a55e3e68e6fab71283ac5c6bb5",
      questions: [
        "batch-surgery-final-438-q3-s125", "surgery-midterm-q0575",
      ]},
    {"sourceId": "1BmNLoeh_sh3PP0R64PYeVVAB1IRjOhBr", "page": 6, "relation": "related", "quoteParts": ["Gallstone, faeces, bezoar (undigested foreign body), foreign body, meconium (baby's first stool)"], "image": "lecture-media/surgery-445/1BmNLoeh_sh3PP0R64PYeVVAB1IRjOhBr-p06.jpg", "imageSha256": "025ae3d015a581e84bb5a01ec5787b8f0c3e09f41bd53302f928ccb8694965a8", "note": "Only provides general bezoar/obstruction background; this source does not name trichobezoar or establish the hair-ingestion presentation.",
      questions: [
        "batch-surgery-final-438-q16-s138", "batch-surgery-final-439-q7-s74", "surgery-midterm-q0433",
      ]},
    {"sourceId": "1BmNLoeh_sh3PP0R64PYeVVAB1IRjOhBr", "page": 6, "relation": "related", "quoteParts": ["Radiation enteritis fibrotic stricture of the small bowel unlikely to settle conservatively."], "image": "lecture-media/surgery-445/1BmNLoeh_sh3PP0R64PYeVVAB1IRjOhBr-p06.jpg", "imageSha256": "025ae3d015a581e84bb5a01ec5787b8f0c3e09f41bd53302f928ccb8694965a8", "note": "Supports radiation-related bowel injury and narrowing; constipation/tenderness alone do not prove perforation, so retain the explanation limitation.",
      questions: [
        "surgery-midterm-q0678",
      ]},
    {"sourceId": "1BmNLoeh_sh3PP0R64PYeVVAB1IRjOhBr", "page": 6, "relation": "related", "quoteParts": ["volvulus (caecal, sigmoid, small bowel)"], "image": "lecture-media/surgery-445/1BmNLoeh_sh3PP0R64PYeVVAB1IRjOhBr-p06.jpg", "imageSha256": "025ae3d015a581e84bb5a01ec5787b8f0c3e09f41bd53302f928ccb8694965a8", "note": "Current445 names volvulus as an obstruction cause but does not teach endoscopic detorsion or recurrence prevention in the cited passage.",
      questions: [
        "batch-surgery-final-438-q17-s139", "surgery-midterm-q0576",
      ]},
    {"sourceId": "1BmNLoeh_sh3PP0R64PYeVVAB1IRjOhBr", "page": 7, "relation": "direct", "quoteParts": ["Adhesions are an important cause", "Adhesions, hernia, Crohn's stricture"], "image": "lecture-media/surgery-445/1BmNLoeh_sh3PP0R64PYeVVAB1IRjOhBr-p07.jpg", "imageSha256": "39a5382bc317424140129584667c38f5fa531856c7273e6a0a4de46ac8af562c",
      questions: [
        "batch-surgery-final-438-q48-s170", "surgery-midterm-q0148", "surgery-midterm-q0499",
      ]},
    {"sourceId": "1BmNLoeh_sh3PP0R64PYeVVAB1IRjOhBr", "page": 7, "relation": "direct", "quoteParts": ["NPO IV fluid NGT decompression Foley's catheter Regular monitoring", "Non complicated = Conservative Functional = Conservative Complicated = Surgery"], "image": "lecture-media/surgery-445/1BmNLoeh_sh3PP0R64PYeVVAB1IRjOhBr-p07.jpg", "imageSha256": "39a5382bc317424140129584667c38f5fa531856c7273e6a0a4de46ac8af562c",
      questions: [
        "batch-surgery-final-438-q12-s134", "batch-surgery-final-439-q9-s76", "batch-surgery-midterm-436-q63-s393",
        "surgery-midterm-q0580", "surgery-midterm-q0587", "surgery-midterm-q0598",
      ]},
    {"sourceId": "1BmNLoeh_sh3PP0R64PYeVVAB1IRjOhBr", "page": 7, "relation": "related", "quoteParts": ["Adhesions are an important cause"], "image": "lecture-media/surgery-445/1BmNLoeh_sh3PP0R64PYeVVAB1IRjOhBr-p07.jpg", "imageSha256": "39a5382bc317424140129584667c38f5fa531856c7273e6a0a4de46ac8af562c", "note": "Supports a possible postoperative obstruction only; no claim that the short recalled stem establishes it.",
      questions: [
        "batch-surgery-midterm-443-q8-s8", "surgery-midterm-q0563",
      ]},
    {"sourceId": "1BmNLoeh_sh3PP0R64PYeVVAB1IRjOhBr", "page": 7, "relation": "related", "quoteParts": ["Adhesions, hernia, Crohn's stricture Colorectal cancer, volvulus, diverticular stricture"], "image": "lecture-media/surgery-445/1BmNLoeh_sh3PP0R64PYeVVAB1IRjOhBr-p07.jpg", "imageSha256": "39a5382bc317424140129584667c38f5fa531856c7273e6a0a4de46ac8af562c", "note": "Supports the SBO/LBO distinction; the question still omits the obstruction level and has no unique reviewed choice.",
      questions: [
        "batch-surgery-final-439-q11-s78", "surgery-midterm-q0370",
      ]},
    {"sourceId": "1BmNLoeh_sh3PP0R64PYeVVAB1IRjOhBr", "page": 7, "relation": "related", "quoteParts": ["Large-bowel", "Colorectal cancer, volvulus, diverticular stricture"], "image": "lecture-media/surgery-445/1BmNLoeh_sh3PP0R64PYeVVAB1IRjOhBr-p07.jpg", "imageSha256": "39a5382bc317424140129584667c38f5fa531856c7273e6a0a4de46ac8af562c", "note": "Supports obstructing colorectal pathology; the image, symptoms and original options still determine the likely specific lesion.",
      questions: [
        "batch-surgery-final-438-q38-s160", "batch-surgery-final-439-q13-s80", "surgery-midterm-q0500",
        "surgery-midterm-q0502",
      ]},
    {"sourceId": "1BmNLoeh_sh3PP0R64PYeVVAB1IRjOhBr", "page": 8, "relation": "related", "quoteParts": ["Periumbilical pain migrating to the RLQ", "Guarding or rebound tenderness if parietal peritoneal inflammation develops"], "image": "lecture-media/surgery-445/1BmNLoeh_sh3PP0R64PYeVVAB1IRjOhBr-p08.jpg", "imageSha256": "1e550f531c8b58a7f8d36ca6fcb5f365572ec070aba1d36e0f9018623274bb5e", "note": "Supports appendicitis presentation, not its exact retrocecal prevalence or diagnosis from age alone.",
      questions: [
        "batch-surgery-midterm-430-q31-s632", "batch-surgery-midterm-431-q11-s581", "batch-surgery-midterm-433-q24-s505",
        "surgery-midterm-q0535", "surgery-midterm-q0547", "surgery-midterm-q0557",
      ]},
    {"sourceId": "1BmNLoeh_sh3PP0R64PYeVVAB1IRjOhBr", "page": 9, "relation": "direct", "quoteParts": ["Diverticular bleeding: sudden, often painless hematochezia (fresh blood)"], "image": "lecture-media/surgery-445/1BmNLoeh_sh3PP0R64PYeVVAB1IRjOhBr-p09.jpg", "imageSha256": "c90c62306b5a3dbe5438263fe74145fd7d427493f2dd7589f15ef56b9ece08ee",
      questions: [
        "batch-surgery-final-438-q46-s168", "batch-surgery-midterm-430-q36-s637", "surgery-midterm-q0600",
        "surgery-midterm-q0605",
      ]},
    {"sourceId": "1BmNLoeh_sh3PP0R64PYeVVAB1IRjOhBr", "page": 9, "relation": "direct", "quoteParts": ["I pericolic abscess/phlegmon • II distant (pelvic/retroperitoneal) abscess • III generalised purulent peritonitis • IV generalised faecal peritonitis."], "image": "lecture-media/surgery-445/1BmNLoeh_sh3PP0R64PYeVVAB1IRjOhBr-p09.jpg", "imageSha256": "c90c62306b5a3dbe5438263fe74145fd7d427493f2dd7589f15ef56b9ece08ee",
      questions: [
        "batch-surgery-final-441-q12-s56", "surgery-midterm-q0509",
      ]},
    {"sourceId": "1BmNLoeh_sh3PP0R64PYeVVAB1IRjOhBr", "page": 9, "relation": "direct", "quoteParts": ["IV generalised faecal peritonitis."], "image": "lecture-media/surgery-445/1BmNLoeh_sh3PP0R64PYeVVAB1IRjOhBr-p09.jpg", "imageSha256": "c90c62306b5a3dbe5438263fe74145fd7d427493f2dd7589f15ef56b9ece08ee",
      questions: [
        "batch-surgery-final-438-q14-s136", "batch-surgery-final-439-q15-s82", "surgery-midterm-q0588",
        "surgery-midterm-q0589",
      ]},
    {"sourceId": "1BmNLoeh_sh3PP0R64PYeVVAB1IRjOhBr", "page": 9, "relation": "direct", "quoteParts": ["Urgent surgical intervention", "Likely Hartmann's procedure (sigmoid colectomy + end colostomy)"], "image": "lecture-media/surgery-445/1BmNLoeh_sh3PP0R64PYeVVAB1IRjOhBr-p09.jpg", "imageSha256": "c90c62306b5a3dbe5438263fe74145fd7d427493f2dd7589f15ef56b9ece08ee",
      questions: [
        "batch-surgery-final-438-q28-s150", "surgery-midterm-q0590",
      ]},
    {"sourceId": "1BmNLoeh_sh3PP0R64PYeVVAB1IRjOhBr", "page": 9, "relation": "related", "quoteParts": ["Unstable/active bleeding (shock index > 1): CTA to identify source IR/urgent colonoscopy", "Stable patient following large bleed (shock index < 1): IP colonoscopy"], "image": "lecture-media/surgery-445/1BmNLoeh_sh3PP0R64PYeVVAB1IRjOhBr-p09.jpg", "imageSha256": "c90c62306b5a3dbe5438263fe74145fd7d427493f2dd7589f15ef56b9ece08ee", "note": "Supports urgency and the stable/unstable localization distinction; do not portray colonoscopy as best for every hemodynamically significant ongoing bleed.",
      questions: [
        "batch-surgery-final-441-q15-s58", "surgery-midterm-q0593",
      ]},
    {"sourceId": "1BmNLoeh_sh3PP0R64PYeVVAB1IRjOhBr", "page": 10, "relation": "direct", "quoteParts": ["Transmural inflammation causes bowel-wall thickening, edema, and potentially fibrosis"], "image": "lecture-media/surgery-445/1BmNLoeh_sh3PP0R64PYeVVAB1IRjOhBr-p10.jpg", "imageSha256": "07bae5b6b2ecd2bf5546aa70b421b200d9bd89afdadf4bfa6dbefca24688ce0d",
      questions: [
        "batch-surgery-midterm-436-q53-s383", "surgery-midterm-q0579",
      ]},
    {"sourceId": "1BmNLoeh_sh3PP0R64PYeVVAB1IRjOhBr", "page": 10, "relation": "related", "quoteParts": ["Crohn's disease most commonly affects the terminal ileum and can involve other parts of the small bowel and right colon", "Approximately 5% of patients may present with isolated perianal Crohn's disease"], "image": "lecture-media/surgery-445/1BmNLoeh_sh3PP0R64PYeVVAB1IRjOhBr-p10.jpg", "imageSha256": "07bae5b6b2ecd2bf5546aa70b421b200d9bd89afdadf4bfa6dbefca24688ce0d", "note": "Supports ileocolonic/perianal Crohn phenotype, but not all pediatric diagnostic endoscopy or familial-risk details.",
      questions: [
        "batch-surgery-midterm-430-q15-s617", "batch-surgery-midterm-431-q26-s596", "surgery-midterm-q0504",
        "surgery-midterm-q0505",
      ]},
    {"sourceId": "1BmNLoeh_sh3PP0R64PYeVVAB1IRjOhBr", "page": 10, "relation": "related", "quoteParts": ["Inflammation starts in the rectum and extends proximally in a continuous pattern, without skip lesions", "In ulcerative colitis, rectal inflammation can cause tenesmus Patients feel the urge to defecate but may pass only mucus or very little stool"], "image": "lecture-media/surgery-445/1BmNLoeh_sh3PP0R64PYeVVAB1IRjOhBr-p10.jpg", "imageSha256": "07bae5b6b2ecd2bf5546aa70b421b200d9bd89afdadf4bfa6dbefca24688ce0d", "note": "Current445 supports continuous rectal disease/tenesmus. It does not specify crypt abscess histology, and distribution alone does not prove every microscopic feature.",
      questions: [
        "batch-surgery-final-438-q47-s169", "batch-surgery-final-439-q12-s79", "batch-surgery-midterm-430-q16-s618",
        "batch-surgery-midterm-430-q18-s620", "batch-surgery-midterm-436-q56-s386", "surgery-midterm-q0527",
        "surgery-midterm-q0553", "surgery-midterm-q0554", "surgery-midterm-q0633",
        "surgery-midterm-q0635",
      ]},
    {"sourceId": "1BmNLoeh_sh3PP0R64PYeVVAB1IRjOhBr", "page": 10, "relation": "related", "quoteParts": ["Transmural inflammation causes bowel-wall thickening", "This is known as creeping fat, a characteristic feature of Crohn's disease", "Crohn's disease most commonly affects the terminal ileum and can involve other parts of the small bowel and right colon"], "image": "lecture-media/surgery-445/1BmNLoeh_sh3PP0R64PYeVVAB1IRjOhBr-p10.jpg", "imageSha256": "07bae5b6b2ecd2bf5546aa70b421b200d9bd89afdadf4bfa6dbefca24688ce0d", "note": "Current445 establishes Crohn phenotype and creeping fat, but not every listed microscopic/endoscopic option. It must not be used to label external creeping fat as a colonoscopic finding.",
      questions: [
        "batch-surgery-midterm-432-q22-s548", "batch-surgery-midterm-433-q19-s500", "batch-surgery-midterm-434-q5-s450",
        "batch-surgery-midterm-435-q14-s409", "batch-surgery-midterm-435-q20-s415", "batch-surgery-midterm-436-q16-s347",
        "batch-surgery-midterm-436-q18-s349", "batch-surgery-midterm-436-q52-s382", "surgery-midterm-q0093",
        "surgery-midterm-q0095", "surgery-midterm-q0399", "surgery-midterm-q0403",
        "surgery-midterm-q0529", "surgery-midterm-q0568", "surgery-midterm-q0643",
        "surgery-midterm-q0645",
      ]},
    {"sourceId": "1BmNLoeh_sh3PP0R64PYeVVAB1IRjOhBr", "page": 12, "relation": "related", "quoteParts": ["Malignant polyps: any lesion with dysplasia extending to submucosa, but no to muscularis propria"], "image": "lecture-media/surgery-445/1BmNLoeh_sh3PP0R64PYeVVAB1IRjOhBr-p12.jpg", "imageSha256": "b685677228a99c3ee4c6972eac39d5e723a9843ec405a63783b68cda86d1d14b", "note": "Source wording incorrectly uses dysplasia for invasion. Preserve the existing explanation: dysplasia needs no invasion; submucosal invasion defines invasive colorectal cancer.",
      questions: [
        "batch-surgery-midterm-437-q20-s311", "surgery-midterm-q0518",
      ]},
    {"sourceId": "1BmNLoeh_sh3PP0R64PYeVVAB1IRjOhBr", "page": 12, "relation": "related", "quoteParts": ["More commonly mucinous Worse overall survival"], "image": "lecture-media/surgery-445/1BmNLoeh_sh3PP0R64PYeVVAB1IRjOhBr-p12.jpg", "imageSha256": "b685677228a99c3ee4c6972eac39d5e723a9843ec405a63783b68cda86d1d14b", "note": "The slide associates mucinous morphology and worse prognosis with right-sided tumors. It is not proof that mucinous histology independently determines prognosis, or that all jaundice is metastasis.",
      questions: [
        "batch-surgery-final-434-q17-s314", "batch-surgery-midterm-436-q15-s346", "surgery-midterm-q0524",
        "surgery-midterm-q0531",
      ]},
    {"sourceId": "1BmNLoeh_sh3PP0R64PYeVVAB1IRjOhBr", "page": 12, "relation": "related", "quoteParts": ["The right colon has a wider lumen, so obstruction tends to occur later", "The left colon has a narrower lumen, so tumors are more likely to cause colicky abdominal pain, distension, obstruction, and fresh rectal bleeding"], "image": "lecture-media/surgery-445/1BmNLoeh_sh3PP0R64PYeVVAB1IRjOhBr-p12.jpg", "imageSha256": "b685677228a99c3ee4c6972eac39d5e723a9843ec405a63783b68cda86d1d14b", "note": "Supports the location-related colorectal cancer pattern; apple-core morphology and tissue subtype are not explicitly stated in this passage.",
      questions: [
        "batch-surgery-final-431-q45-s434", "batch-surgery-final-434-q21-s318", "batch-surgery-final-437-q13-s185",
        "batch-surgery-final-437-q78-s250", "batch-surgery-midterm-435-q21-s416", "surgery-midterm-q0516",
        "surgery-midterm-q0521", "surgery-midterm-q0530", "surgery-midterm-q0533",
        "surgery-midterm-q0552",
      ]},
    {"sourceId": "1BmNLoeh_sh3PP0R64PYeVVAB1IRjOhBr", "page": 13, "relation": "direct", "quoteParts": ["1. Identify clinical presentation Rectal bleeding", "3. Initial investigations Full blood count (look for anemia) Iron studies if anemia suspected Diagnostic colonoscopy with biopsy (if no contraindication)"], "image": "lecture-media/surgery-445/1BmNLoeh_sh3PP0R64PYeVVAB1IRjOhBr-p13.jpg", "imageSha256": "59ea16024ca421a1845e739655a271b611e58685bdbe73e18bba3625632ebc2a",
      questions: [
        "batch-surgery-final-430-q33-s470", "batch-surgery-final-431-q47-s436", "surgery-midterm-q0646",
        "surgery-midterm-q0650",
      ]},
    {"sourceId": "1BmNLoeh_sh3PP0R64PYeVVAB1IRjOhBr", "page": 13, "relation": "related", "quoteParts": ["Colorectal cancer in a first-degree relative Hereditary syndromes (e.g. Lynch syndrome, FAP)"], "image": "lecture-media/surgery-445/1BmNLoeh_sh3PP0R64PYeVVAB1IRjOhBr-p13.jpg", "imageSha256": "59ea16024ca421a1845e739655a271b611e58685bdbe73e18bba3625632ebc2a", "note": "Supports familial risk; does not establish a numerical relative-risk estimate for several second-degree relatives.",
      questions: [
        "batch-surgery-final-433-q45-s363", "batch-surgery-midterm-430-q34-s635", "surgery-midterm-q0540",
        "surgery-midterm-q0558",
      ]},
    {"sourceId": "1BmNLoeh_sh3PP0R64PYeVVAB1IRjOhBr", "page": 13, "relation": "related", "quoteParts": ["Diagnostic colonoscopy with biopsy (if no contraindication)"], "image": "lecture-media/surgery-445/1BmNLoeh_sh3PP0R64PYeVVAB1IRjOhBr-p13.jpg", "imageSha256": "59ea16024ca421a1845e739655a271b611e58685bdbe73e18bba3625632ebc2a", "note": "Supports diagnostic evaluation for malignancy; does not establish the6–8week interval after resolved complicated diverticulitis.",
      questions: [
        "batch-surgery-final-438-q24-s146", "surgery-midterm-q0515",
      ]},
    {"sourceId": "1BmNLoeh_sh3PP0R64PYeVVAB1IRjOhBr", "page": 14, "relation": "direct", "quoteParts": ["Adjuvant Chemotherapy TNM Stage 3 (Positive Lymph nodes) High risk TNM Stage 2", "Surgical resection is mainsaty treatment in non metastatic colon cancer"], "image": "lecture-media/surgery-445/1BmNLoeh_sh3PP0R64PYeVVAB1IRjOhBr-p14.jpg", "imageSha256": "f85a9deb4e35fa0f54fd8ef9215f02edf7f1f6a656b8e4666a9627580b4430c2",
      questions: [
        "batch-surgery-final-436-q5-s268", "surgery-midterm-q0522",
      ]},
    {"sourceId": "1BmNLoeh_sh3PP0R64PYeVVAB1IRjOhBr", "page": 14, "relation": "related", "quoteParts": ["Any positive Lymph node directly Stage 3 Any Metastatic disease Stage 4", "At least 12 lymph nodes should be examined for adequate pathological staging of colon cancer"], "image": "lecture-media/surgery-445/1BmNLoeh_sh3PP0R64PYeVVAB1IRjOhBr-p14.jpg", "imageSha256": "f85a9deb4e35fa0f54fd8ef9215f02edf7f1f6a656b8e4666a9627580b4430c2", "note": "Current445 supports staging importance and node assessment; exact T2/T4b/N1/N2a thresholds are not present in this native passage and require independent TNM criteria.",
      questions: [
        "batch-surgery-final-430-q35-s472", "batch-surgery-final-433-q11-s329", "batch-surgery-final-433-q42-s360",
        "batch-surgery-midterm-432-q17-s543", "batch-surgery-midterm-432-q25-s551", "surgery-midterm-q0534",
        "surgery-midterm-q0538", "surgery-midterm-q0543", "surgery-midterm-q0545",
        "surgery-midterm-q0560",
      ]},
    {"sourceId": "1Fv6NiRwldacQWhOXGWJC2bupy3zaNskf", "page": 5, "relation": "related", "quoteParts": ["Fluid Composition", "Ringer’s Lactate"], "image": "lecture-media/mid-evidence/surgery/1Fv6NiRwldacQWhOXGWJC2bupy3zaNskf-005.jpg", "imageSha256": "64a8bf1046309ca114340c8d92f2d94d5841cd3530e4d337149d0b0115fbc74c", "note": "The table compares normal saline with lactated Ringer’s. The question asks about plain Ringer’s, which has no added lactate.",
      questions: [
        "batch-surgery-final-434-q19-s316", "surgery-midterm-q0065",
      ]},
    {"sourceId": "1GPegcWIM8ifYeES54yfKGoL45H6ocbaC", "page": 3, "relation": "direct", "quoteParts": ["Family history main risk factor"], "image": "lecture-media/surgery-445/1GPegcWIM8ifYeES54yfKGoL45H6ocbaC-p03.jpg", "imageSha256": "1a4346ab59b4bc7a08fba3571378dd38de1f9fde63fadf4cf906fc64f07874c9",
      questions: [
        "batch-surgery-midterm-438-q75-s289", "surgery-midterm-q0920", "surgery-midterm-q0925",
      ]},
    {"sourceId": "1GPegcWIM8ifYeES54yfKGoL45H6ocbaC", "page": 3, "relation": "direct", "quoteParts": ["Treatment", "Endovenous ablation"], "image": "lecture-media/surgery-445/1GPegcWIM8ifYeES54yfKGoL45H6ocbaC-p03.jpg", "imageSha256": "1a4346ab59b4bc7a08fba3571378dd38de1f9fde63fadf4cf906fc64f07874c9",
      questions: [
        "batch-surgery-midterm-437-q38-s329", "surgery-midterm-q0928",
      ]},
    {"sourceId": "1GPegcWIM8ifYeES54yfKGoL45H6ocbaC", "page": 4, "relation": "related", "quoteParts": ["Duplex is the principal imaging test."], "image": "lecture-media/surgery-445/1GPegcWIM8ifYeES54yfKGoL45H6ocbaC-p04.jpg", "imageSha256": "e0ce6131e61529f52f3c40abff34c1025934573c0efe133bd0dc2369da4ef7c0", "note": "The stem suggests postoperative DVT, but the original choices omit duplex. This source does not endorse venography as routine first-line imaging.",
      questions: [
        "batch-surgery-midterm-441-q40-s128", "surgery-midterm-q0014",
      ]},
    {"sourceId": "1Gkgcq9GDUW8CzmkOu0XXllGq5DPQC8n4", "page": 4, "relation": "direct", "quoteParts": ["T5–T9 - celiac plexus", "lower esophagus → 2nd part duodenum + liver, gallbladder, pancreas, spleen"], "image": "lecture-media/surgery-445/1Gkgcq9GDUW8CzmkOu0XXllGq5DPQC8n4-p04.jpg", "imageSha256": "d9f8c7ae2a26bbe3c383e2bb00ca1a2b001addb1437fbd27e857f7e3f8950f4a",
      questions: [
        "batch-surgery-final-432-q16-s380", "surgery-midterm-q0481",
      ]},
    {"sourceId": "1Gkgcq9GDUW8CzmkOu0XXllGq5DPQC8n4", "page": 5, "relation": "direct", "quoteParts": ["Inflammation reaching the parietal peritoneum.", "Localized tenderness · guarding · rebound", "Percussion tenderness · rigidity when generalized"], "image": "lecture-media/surgery-mid/1Gkgcq9GDUW8CzmkOu0XXllGq5DPQC8n4-005.jpg", "imageSha256": "944f56e9e1f8b62e622e9dd8e4858180256d4bca297421193b566cb75b9e154b",
      questions: [
        "batch-surgery-midterm-443-q4-s4", "batch-surgery-midterm-443-q5-s5", "surgery-midterm-q0561",
        "surgery-midterm-q0562",
      ]},
    {"sourceId": "1Gkgcq9GDUW8CzmkOu0XXllGq5DPQC8n4", "page": 5, "relation": "related", "quoteParts": ["Inflammation reaching the parietal peritoneum.", "Localized tenderness · guarding · rebound"], "image": "lecture-media/surgery-mid/1Gkgcq9GDUW8CzmkOu0XXllGq5DPQC8n4-005.jpg", "imageSha256": "944f56e9e1f8b62e622e9dd8e4858180256d4bca297421193b566cb75b9e154b", "note": "Supports rebound as a peritoneal sign but not its being the first physical-assessment step; retain existing triage caveats.",
      questions: [
        "batch-surgery-midterm-438-q43-s257", "batch-surgery-midterm-439-q6-s150", "surgery-midterm-q0566",
        "surgery-midterm-q0567",
      ]},
    {"sourceId": "1Gkgcq9GDUW8CzmkOu0XXllGq5DPQC8n4", "page": 7, "relation": "direct", "quoteParts": ["Patient behaviour Restless, writhing, nauseated", "Lies still; hurts to move or cough"], "image": "lecture-media/surgery-mid/1Gkgcq9GDUW8CzmkOu0XXllGq5DPQC8n4-007.jpg", "imageSha256": "a86c552a3a51dc9862df4c276cea56ae56e28e6d024dc521dc5d12c3468e0043",
      questions: [
        "batch-surgery-midterm-435-q12-s407", "surgery-final-q1129",
      ]},
    {"sourceId": "1Gkgcq9GDUW8CzmkOu0XXllGq5DPQC8n4", "page": 8, "relation": "direct", "quoteParts": ["Migration midline → one side → visceral process reaching the parietal peritoneum"], "image": "lecture-media/surgery-mid/1Gkgcq9GDUW8CzmkOu0XXllGq5DPQC8n4-008.jpg", "imageSha256": "ee8ac7ea16fceb71b3d45b69eb0fe470f6b0ebc5d8605c6a14b3ff2eb08268a1",
      questions: [
        "batch-surgery-midterm-434-q15-s460", "batch-surgery-midterm-436-q21-s352", "surgery-midterm-q0569",
        "surgery-midterm-q0570",
      ]},
    {"sourceId": "1Gkgcq9GDUW8CzmkOu0XXllGq5DPQC8n4", "page": 9, "relation": "direct", "quoteParts": ["Pain out of proportion to exam: acute mesenteric ischemia"], "image": "lecture-media/surgery-mid/1Gkgcq9GDUW8CzmkOu0XXllGq5DPQC8n4-009.jpg", "imageSha256": "075ca43d4763dab6ca56b86b692070e8dcc5b72d04ab9e5af62bcfbec6fea22d",
      questions: [
        "batch-surgery-midterm-436-q32-s363", "surgery-midterm-q0525",
      ]},
    {"sourceId": "1Gkgcq9GDUW8CzmkOu0XXllGq5DPQC8n4", "page": 9, "relation": "related", "quoteParts": ["Pain out of proportion to exam: acute mesenteric ischemia"], "image": "lecture-media/surgery-mid/1Gkgcq9GDUW8CzmkOu0XXllGq5DPQC8n4-009.jpg", "imageSha256": "075ca43d4763dab6ca56b86b692070e8dcc5b72d04ab9e5af62bcfbec6fea22d", "note": "Supports the characteristic ischemic pain pattern; atrial-fibrillation/post-MI embolism is the existing clinical etiologic explanation rather than a fact established here.",
      questions: [
        "batch-surgery-midterm-431-q12-s582", "batch-surgery-midterm-432-q19-s545", "batch-surgery-midterm-434-q27-s472",
        "surgery-midterm-q0630", "surgery-midterm-q0631", "surgery-midterm-q0893",
      ]},
    {"sourceId": "1Gq5tAReDxiCth4iwAfm0myrrgcE1CY-T", "page": 6, "relation": "direct", "quoteParts": ["They lie superficially in the dermis, are usually 1 mm or less"], "image": "lecture-media/surgery-mid/1Gq5tAReDxiCth4iwAfm0myrrgcE1CY-T-006.jpg", "imageSha256": "69109cef2f96bcbb70acf6519fa554fe0613b9cb35d0e1a2cb0b5617547b77f8", "note": "Current Team445/lecturer material checked but no sufficiently specific replacement found. Existing exact source retained; original Gift key unchanged.",
      questions: [
        "batch-surgery-final-433-q38-s356", "surgery-midterm-q0258",
      ]},
    {"sourceId": "1Gq5tAReDxiCth4iwAfm0myrrgcE1CY-T", "page": 10, "relation": "direct", "quoteParts": ["Only in cases where we plan to intervene / treat (ex. Inserting a stent)."], "image": "lecture-media/surgery-mid/1Gq5tAReDxiCth4iwAfm0myrrgcE1CY-T-010.jpg", "imageSha256": "e1f8d874c98b5929f0739a56cc4e3f461f8746397b9027077d5cf6ac3003234c", "note": "Current Team445/lecturer material checked but no sufficiently specific replacement found. Existing exact source retained; original Gift key unchanged.",
      questions: [
        "surgery-midterm-q0910",
      ]},
    {"sourceId": "1IFhv3ubcmyoUs_eOapfabSNC9XygQ1tv", "page": 2, "relation": "direct", "quoteParts": ["Lethal Triad Components: Hypothermia Acidosis Coagulopathy"], "image": "lecture-media/surgery-mid/1IFhv3ubcmyoUs_eOapfabSNC9XygQ1tv-002.jpg", "imageSha256": "1a962b4bdac26ec8d464b88019802453bd94c06777657983d8d208b2c1106418",
      questions: [
        "batch-surgery-final-430-q1-s438", "surgery-midterm-q0108", "surgery-midterm-q0212",
      ]},
    {"sourceId": "1IFhv3ubcmyoUs_eOapfabSNC9XygQ1tv", "page": 3, "relation": "direct", "quoteParts": ["Where can a trauma patient bleed?", "chest, abdomen, pelvis/retroperitoneum, long bones, external."], "image": "lecture-media/surgery-mid/1IFhv3ubcmyoUs_eOapfabSNC9XygQ1tv-003.jpg", "imageSha256": "09f5610e94bb53ebcc4ae22fed637633cce46cea6e64a337d48f59980a2d3b76",
      questions: [
        "surgery-midterm-q0105",
      ]},
    {"sourceId": "1IFhv3ubcmyoUs_eOapfabSNC9XygQ1tv", "page": 3, "relation": "related", "quoteParts": ["Where can a trauma patient bleed?", "chest, abdomen, pelvis/retroperitoneum, long bones, external."], "image": "lecture-media/surgery-mid/1IFhv3ubcmyoUs_eOapfabSNC9XygQ1tv-003.jpg", "imageSha256": "09f5610e94bb53ebcc4ae22fed637633cce46cea6e64a337d48f59980a2d3b76", "note": "Lists intra-abdominal hemorrhage as a compartment, but does not directly identify liver laceration against the exact options. Keep the more specific older444 explanation/context.",
      questions: [
        "batch-surgery-midterm-443-q25-s25", "surgery-midterm-q0004",
      ]},
    {"sourceId": "1IFhv3ubcmyoUs_eOapfabSNC9XygQ1tv", "page": 4, "relation": "direct", "quoteParts": ["Tension pneumothorax (1)", "Distended neck veins, absent breath sounds,", "hyperresonance, tracheal deviation (late)", "Needle decompression → chest drain"], "image": "lecture-media/surgery-mid/1IFhv3ubcmyoUs_eOapfabSNC9XygQ1tv-004.jpg", "imageSha256": "232b405c692487c534ad6c48d16e6f3e8187360f888ba6d98edbd89fdd64aa00",
      questions: [
        "batch-surgery-final-431-q8-s397", "batch-surgery-final-437-q39-s211", "batch-surgery-final-437-q8-s180",
        "batch-surgery-midterm-432-q35-s561", "batch-surgery-midterm-437-q36-s327", "surgery-midterm-444-gift-q15",
        "surgery-midterm-q0118", "surgery-midterm-q0125", "surgery-midterm-q0159",
        "surgery-midterm-q0199", "surgery-midterm-q0204", "surgery-midterm-q0322",
        "surgery-midterm-q0336",
      ]},
    {"sourceId": "1IFhv3ubcmyoUs_eOapfabSNC9XygQ1tv", "page": 7, "relation": "direct", "quoteParts": ["Blood loss (mL) <750 750–1500 1500–2000 >2000", "Heart rate <100 100–120 120–140 >140", "Respiratory rate 14–20 20–30 30–40 >35", "Mental status Slightly anxious Anxious Confused Lethargic"], "image": "lecture-media/surgery-mid/1IFhv3ubcmyoUs_eOapfabSNC9XygQ1tv-007.jpg", "imageSha256": "b395fde1f206d63f724cc3fb884124b1530de429d3646b1a63741cdcecf6e478",
      questions: [
        "batch-surgery-final-437-q3-s175", "batch-surgery-final-437-q35-s207", "surgery-midterm-q0152",
        "surgery-midterm-q0156",
      ]},
    {"sourceId": "1IFhv3ubcmyoUs_eOapfabSNC9XygQ1tv", "page": 7, "relation": "direct", "quoteParts": ["PARAMETER CLASS I CLASS II CLASS III CLASS IV", "Blood loss (%) <15% 15–30% 30–40% >40%", "Heart rate <100 100–120 120–140 >140", "Blood pressure Normal Normal Decreased Decreased"], "image": "lecture-media/surgery-mid/1IFhv3ubcmyoUs_eOapfabSNC9XygQ1tv-007.jpg", "imageSha256": "b395fde1f206d63f724cc3fb884124b1530de429d3646b1a63741cdcecf6e478",
      questions: [
        "surgery-midterm-q0107",
      ]},
    {"sourceId": "1IFhv3ubcmyoUs_eOapfabSNC9XygQ1tv", "page": 9, "relation": "related", "quoteParts": ["Cardiac tamponade", "Muffled (Beck's triad)", "Pericardiocentesis"], "image": "lecture-media/surgery-445/1IFhv3ubcmyoUs_eOapfabSNC9XygQ1tv-p09.jpg", "imageSha256": "e4590b069d74c2ade4f097fbd6e093f883cf3b694136514f581a4d241d7df0a8", "note": "Directly supports tamponade signs/treatment, but the missing or weak radiographic information in this stem does not establish tamponade by itself. Keep bedside ultrasound confirmation and surgical-temporizing caveat in explanation.",
      questions: [
        "batch-surgery-midterm-436-q29-s360", "surgery-midterm-q0175",
      ]},
    {"sourceId": "1KO2nKtdVPsLFzbt6BNnCOiShPYxymJic", "page": 13, "relation": "direct", "quoteParts": ["If we placed the tube in the patient’s chest and 1500mL immediately came out of them."], "image": "lecture-media/surgery-mid/1KO2nKtdVPsLFzbt6BNnCOiShPYxymJic-013.jpg", "imageSha256": "0d0eb0028b10b3605cac19efea79223bf45238aee488af96a3d892f3a767dd98", "note": "Current Team445/lecturer material checked but no sufficiently specific replacement found. Existing exact source retained; original Gift key unchanged.",
      questions: [
        "batch-surgery-final-442-q36-s36", "surgery-midterm-q0730",
      ]},
    {"sourceId": "1KO2nKtdVPsLFzbt6BNnCOiShPYxymJic", "page": 13, "relation": "direct", "quoteParts": ["Picture Represent Pneumothorax in the right side How to Treat it? Chest Tube"], "image": "lecture-media/surgery-mid/1KO2nKtdVPsLFzbt6BNnCOiShPYxymJic-013.jpg", "imageSha256": "0d0eb0028b10b3605cac19efea79223bf45238aee488af96a3d892f3a767dd98", "note": "Current Team445/lecturer material checked but no sufficiently specific replacement found. Existing exact source retained; original Gift key unchanged.",
      questions: [
        "batch-surgery-midterm-439-q50-s194", "batch-surgery-midterm-442-q24-s70", "surgery-midterm-q0729",
        "surgery-midterm-q0733",
      ]},
    {"sourceId": "1K_w-4_oA8IRpTgGXOW3AAEywOuPYYFek", "page": 2, "relation": "related", "quoteParts": ["The liver is divided into 8 segments, each with its own portal triad"], "image": "lecture-media/surgery-445/1K_w-4_oA8IRpTgGXOW3AAEywOuPYYFek-p02.jpg", "imageSha256": "8eca77f8c017a8558ea8cd55f5f805c9b36024f1fa5e14587ee92c4a9ed0dd29", "note": "Supports resectional anatomy; this passage does not state a universally safe percentage or remnant requirement.",
      questions: [
        "batch-surgery-final-432-q25-s389", "surgery-midterm-q0485",
      ]},
    {"sourceId": "1K_w-4_oA8IRpTgGXOW3AAEywOuPYYFek", "page": 5, "relation": "direct", "quoteParts": ["gastric fundal varices", "massive upper GI bleeding (hematemesis)"], "image": "lecture-media/surgery-445/1K_w-4_oA8IRpTgGXOW3AAEywOuPYYFek-p05.jpg", "imageSha256": "435fe5a3923425624e31958527f35659f29d43d995dce4a0f43adfb23fd709ed",
      questions: [
        "batch-surgery-midterm-435-q19-s414", "surgery-midterm-q0603",
      ]},
    {"sourceId": "1K_w-4_oA8IRpTgGXOW3AAEywOuPYYFek", "page": 7, "relation": "related", "quoteParts": ["Lower esophagus and gastric fundus → massive upper GI bleeding", "Left gastric vein short gastric veins"], "image": "lecture-media/surgery-445/1K_w-4_oA8IRpTgGXOW3AAEywOuPYYFek-p07.jpg", "imageSha256": "c66f2c93572bc9116133db2c7656a0163d0ca78d6583da7369159418b04dd6b4", "note": "Explains the variceal bleeding mechanism; the specific noncirrhotic/PVT context and relative first-presentation ranking are supplied by the case and clinical interpretation.",
      questions: [
        "batch-surgery-midterm-431-q16-s586", "batch-surgery-midterm-432-q23-s549", "batch-surgery-midterm-436-q11-s342",
        "surgery-midterm-q0447", "surgery-midterm-q0484", "surgery-midterm-q0487",
      ]},
    {"sourceId": "1K_w-4_oA8IRpTgGXOW3AAEywOuPYYFek", "page": 8, "relation": "related", "quoteParts": ["A valuable prognostic index of 2 clinical and 3 laboratory parameters.", "INR", "1.7–2.2"], "image": "lecture-media/surgery-445/1K_w-4_oA8IRpTgGXOW3AAEywOuPYYFek-p08.jpg", "imageSha256": "7135dc3486eaaf569d3854ce2f63264b3c9cd65228b88821e31a705ba9eed26a",
      questions: [
        "batch-surgery-midterm-433-q36-s517", "surgery-midterm-q0477",
      ]},
    {"sourceId": "1K_w-4_oA8IRpTgGXOW3AAEywOuPYYFek", "page": 8, "relation": "related", "quoteParts": ["It controls variceal bleeding and ascites, but can cause encephalopathy."], "image": "lecture-media/surgery-445/1K_w-4_oA8IRpTgGXOW3AAEywOuPYYFek-p08.jpg", "imageSha256": "7135dc3486eaaf569d3854ce2f63264b3c9cd65228b88821e31a705ba9eed26a", "note": "Supports TIPS mechanism and encephalopathy risk, while the rescue-after-endoscopy indication remains clinical.",
      questions: [
        "batch-surgery-midterm-432-q12-s538", "surgery-midterm-q0478",
      ]},
    {"sourceId": "1K_w-4_oA8IRpTgGXOW3AAEywOuPYYFek", "page": 8, "relation": "related", "quoteParts": ["Lowest possible score = 5", "A valuable prognostic index of 2 clinical and 3 laboratory parameters."], "image": "lecture-media/surgery-445/1K_w-4_oA8IRpTgGXOW3AAEywOuPYYFek-p08.jpg", "imageSha256": "7135dc3486eaaf569d3854ce2f63264b3c9cd65228b88821e31a705ba9eed26a", "note": "The current table contains Child-Pugh thresholds, but its extracted reading order is scrambled. Numerical calculation must be checked against the actual table image; no claim that these short quotes alone prove the score.",
      questions: [
        "batch-surgery-midterm-434-q12-s457", "surgery-midterm-q0461",
      ]},
    {"sourceId": "1K_w-4_oA8IRpTgGXOW3AAEywOuPYYFek", "page": 9, "relation": "direct", "quoteParts": ["Shifting dullness and fluid thrill"], "image": "lecture-media/surgery-445/1K_w-4_oA8IRpTgGXOW3AAEywOuPYYFek-p09.jpg", "imageSha256": "4d1607b000db4e05809742d73c88fcc5db065d7c099ad493fba4ab7df9ce4784",
      questions: [
        "surgery-midterm-q0564",
      ]},
    {"sourceId": "1K_w-4_oA8IRpTgGXOW3AAEywOuPYYFek", "page": 9, "relation": "related", "quoteParts": ["advanced cirrhosis", "Hypoalbuminemia→ 1. low oncotic pressure; fluid leaks out of the splanchnic and hepatic vessels"], "image": "lecture-media/surgery-445/1K_w-4_oA8IRpTgGXOW3AAEywOuPYYFek-p09.jpg", "imageSha256": "4d1607b000db4e05809742d73c88fcc5db065d7c099ad493fba4ab7df9ce4784", "note": "Explains the ascites already described; it does not rank the commonest initial complication in all pediatric chronic liver diseases.",
      questions: [
        "batch-surgery-midterm-433-q14-s495", "surgery-midterm-q0618",
      ]},
    {"sourceId": "1K_w-4_oA8IRpTgGXOW3AAEywOuPYYFek", "page": 10, "relation": "related", "quoteParts": ["Hemangioma", "Most common benign liver tumor"], "image": "lecture-media/surgery-445/1K_w-4_oA8IRpTgGXOW3AAEywOuPYYFek-p10.jpg", "imageSha256": "88d0b83871e91402e0f0f32ff5697cbd1000cb6253d5a79ecd969bae034b5f9d", "note": "The extraction orders the table columns imperfectly; the original table visually links hemangioma with commonest benign liver tumor. Imaging characterization remains necessary.",
      questions: [
        "batch-surgery-midterm-435-q28-s423", "surgery-midterm-q0180",
      ]},
    {"sourceId": "1K_w-4_oA8IRpTgGXOW3AAEywOuPYYFek", "page": 10, "relation": "related", "quoteParts": ["Hepatic adenoma", "oral contraceptive use.", "fear of malignancy, bleeding"], "image": "lecture-media/surgery-445/1K_w-4_oA8IRpTgGXOW3AAEywOuPYYFek-p10.jpg", "imageSha256": "88d0b83871e91402e0f0f32ff5697cbd1000cb6253d5a79ecd969bae034b5f9d", "note": "Current445 supports adenoma risk background; this deck explicitly excludes management requirements and does not state the7cm resection threshold.",
      questions: [
        "batch-surgery-midterm-432-q16-s542", "surgery-midterm-q0480",
      ]},
    {"sourceId": "1K_w-4_oA8IRpTgGXOW3AAEywOuPYYFek", "page": 11, "relation": "related", "quoteParts": ["From the bile duct, could either be intra or extrahepatic.", "CA 19-9 serum levels elevated, dark urine, pale stools"], "image": "lecture-media/surgery-445/1K_w-4_oA8IRpTgGXOW3AAEywOuPYYFek-p11.jpg", "imageSha256": "7cc5a43260364b11f49a2bb801e1b84b323ce317f09b94ed9037b56c1a110708", "note": "Supports the cholangiocarcinoma syndrome, but the exact porta-hepatis location in the question provides the hilar localization.",
      questions: [
        "batch-surgery-midterm-431-q18-s588", "surgery-midterm-q0622",
      ]},
    {"sourceId": "1K_w-4_oA8IRpTgGXOW3AAEywOuPYYFek", "page": 11, "relation": "related", "quoteParts": ["From the bile duct, could either be intra or extrahepatic.", "CA 19-9 serum levels elevated, dark urine, pale stools"], "image": "lecture-media/surgery-445/1K_w-4_oA8IRpTgGXOW3AAEywOuPYYFek-p11.jpg", "imageSha256": "7cc5a43260364b11f49a2bb801e1b84b323ce317f09b94ed9037b56c1a110708", "note": "The original malignant duct brushings and MRCP location are decisive; the cited teaching gives cholangiocarcinoma background and does not validate CA19-9 alone.",
      questions: [
        "surgery-midterm-q0435",
      ]},
    {"sourceId": "1K_w-4_oA8IRpTgGXOW3AAEywOuPYYFek", "page": 11, "relation": "related", "quoteParts": ["Hepatitis B, C, cirrhosis, aflatoxin"], "image": "lecture-media/surgery-445/1K_w-4_oA8IRpTgGXOW3AAEywOuPYYFek-p11.jpg", "imageSha256": "7cc5a43260364b11f49a2bb801e1b84b323ce317f09b94ed9037b56c1a110708", "note": "Teaches underlying liver risk factors, but does not dictate one unique assessment for an already diagnosed HCC.",
      questions: [
        "batch-surgery-midterm-434-q14-s459", "surgery-midterm-q0463",
      ]},
    {"sourceId": "1K_w-4_oA8IRpTgGXOW3AAEywOuPYYFek", "page": 12, "relation": "related", "quoteParts": ["DDx of a cystic liver lesion: simple cyst · hydatid cyst · pyogenic abscess · amebic abscess · cystadenoma", "Mostly incidental; hepatomegaly, chronic RUQ pain."], "image": "lecture-media/surgery-445/1K_w-4_oA8IRpTgGXOW3AAEywOuPYYFek-p12.jpg", "imageSha256": "5fde551796261a43bc451331a06399bcc4a16fe2187f14f37d5a6f1e3b278fb4", "note": "Supports characterization and hydatid differential; the excerpt does not select a management option from an incompletely characterized cyst.",
      questions: [
        "batch-surgery-final-436-q32-s295", "surgery-midterm-q0452",
      ]},
    {"sourceId": "1K_w-4_oA8IRpTgGXOW3AAEywOuPYYFek", "page": 12, "relation": "related", "quoteParts": ["Echinococcus granulosus", "Rupture, most often into the biliary tree → obstructive jaundice or cholangitis", "peritoneum → peritonitis, anaphylactic shock"], "image": "lecture-media/surgery-445/1K_w-4_oA8IRpTgGXOW3AAEywOuPYYFek-p12.jpg", "imageSha256": "5fde551796261a43bc451331a06399bcc4a16fe2187f14f37d5a6f1e3b278fb4", "note": "Supports hydatid-disease complications; albendazole and stage-based procedural decisions are independent clinical explanation.",
      questions: [
        "batch-surgery-midterm-431-q19-s589", "surgery-midterm-q0489",
      ]},
    {"sourceId": "1K_w-4_oA8IRpTgGXOW3AAEywOuPYYFek", "page": 13, "relation": "related", "quoteParts": ["strongly associated with ulcerative colitis", "Progressive cholestasis → biliary cirrhosis → liver failure."], "image": "lecture-media/surgery-445/1K_w-4_oA8IRpTgGXOW3AAEywOuPYYFek-p13.jpg", "imageSha256": "d2eaf6dd41e4345ad469c8086edf7bb21222e69f62bed31441448f1f567fff37", "note": "Current445 establishes the PSC/UC association, but not persistence after colectomy; keep that as clinical interpretation.",
      questions: [
        "batch-surgery-midterm-436-q12-s343", "surgery-midterm-q0523",
      ]},
    {"sourceId": "1MwWbo3gAYeFGIfR35lCa6isVzB-JYtkN", "page": 2, "relation": "direct", "quoteParts": ["Superior- Inferior border of the liver Inferior / Lateral- Cystic duct. Medial- Common hepatic duct."], "image": "lecture-media/surgery-445/1MwWbo3gAYeFGIfR35lCa6isVzB-JYtkN-p02.jpg", "imageSha256": "605c53f86a52c39c6efe28e3bad0894ab327fa7ea9c0a872c5b099e0f66ddbc6",
      questions: [
        "batch-surgery-midterm-433-q20-s501", "surgery-midterm-q0470",
      ]},
    {"sourceId": "1MwWbo3gAYeFGIfR35lCa6isVzB-JYtkN", "page": 3, "relation": "direct", "quoteParts": ["Incidentally found gallstone in ultrasound exam for other problems", "Routine cholecystectomy is not indicated"], "image": "lecture-media/surgery-445/1MwWbo3gAYeFGIfR35lCa6isVzB-JYtkN-p03.jpg", "imageSha256": "0be4caa031da425f7ba465619c77dcd0dc8cc7c813978f2703f6971409a067b6",
      questions: [
        "batch-surgery-midterm-435-q29-s424", "surgery-midterm-q0440", "surgery-midterm-q0457",
      ]},
    {"sourceId": "1MwWbo3gAYeFGIfR35lCa6isVzB-JYtkN", "page": 3, "relation": "related", "quoteParts": ["The liver produces around 500 ml to 1500 ml of bile daily"], "image": "lecture-media/surgery-445/1MwWbo3gAYeFGIfR35lCa6isVzB-JYtkN-p03.jpg", "imageSha256": "0be4caa031da425f7ba465619c77dcd0dc8cc7c813978f2703f6971409a067b6", "note": "Source gives a broader500–1500mL/day range than the old explanation500–1000; it is background, not exact numerical proof for the narrower interval.",
      questions: [
        "batch-surgery-midterm-430-q24-s625", "surgery-midterm-q0495",
      ]},
    {"sourceId": "1MwWbo3gAYeFGIfR35lCa6isVzB-JYtkN", "page": 4, "relation": "direct", "quoteParts": ["The best test that can prove the presence of stones in the gallbladder is US."], "image": "lecture-media/surgery-445/1MwWbo3gAYeFGIfR35lCa6isVzB-JYtkN-p04.jpg", "imageSha256": "0d65efbd265107b19bcb5d0e2b93a4f9ba1418daf6d0c6a3c0af670b001247f4",
      questions: [
        "surgery-midterm-q0425",
      ]},
    {"sourceId": "1MwWbo3gAYeFGIfR35lCa6isVzB-JYtkN", "page": 4, "relation": "direct", "quoteParts": ["Wax/waning postprandial epigastric/RUQ pain due to transient cystic duct obstruction by stone", "No fever, No leukocytosis, Normal LFT"], "image": "lecture-media/surgery-445/1MwWbo3gAYeFGIfR35lCa6isVzB-JYtkN-p04.jpg", "imageSha256": "0d65efbd265107b19bcb5d0e2b93a4f9ba1418daf6d0c6a3c0af670b001247f4",
      questions: [
        "surgery-midterm-q0424",
      ]},
    {"sourceId": "1MwWbo3gAYeFGIfR35lCa6isVzB-JYtkN", "page": 5, "relation": "direct", "quoteParts": ["RUQ pain (>24hrs) +/- fever, WBC, Normal LFT.", "Ultrasound is the first choice for imaging", "Increased wall thickness (> 4 mm)", "Pericholecystic fluid"], "image": "lecture-media/surgery-445/1MwWbo3gAYeFGIfR35lCa6isVzB-JYtkN-p05.jpg", "imageSha256": "009f242b45b6e8abcab341de359084043e3ca23c492e8d2346c009403eab5563",
      questions: [
        "batch-surgery-final-442-q3-s3", "surgery-midterm-q0423", "surgery-midterm-q0426",
        "surgery-midterm-q0427",
      ]},
    {"sourceId": "1MwWbo3gAYeFGIfR35lCa6isVzB-JYtkN", "page": 5, "relation": "related", "quoteParts": ["Increased wall thickness (> 4 mm)", "Pericholecystic fluid"], "image": "lecture-media/surgery-445/1MwWbo3gAYeFGIfR35lCa6isVzB-JYtkN-p05.jpg", "imageSha256": "009f242b45b6e8abcab341de359084043e3ca23c492e8d2346c009403eab5563", "note": "Gallstones alone and a nonvisualized appendix do not establish the combined diagnosis; source only supports the cholecystitis imaging differential.",
      questions: [
        "batch-surgery-midterm-435-q25-s420", "surgery-midterm-q0455",
      ]},
    {"sourceId": "1MwWbo3gAYeFGIfR35lCa6isVzB-JYtkN", "page": 7, "relation": "direct", "quoteParts": ["Common complication POST ERCP, ITS PANCREATITIS"], "image": "lecture-media/surgery-445/1MwWbo3gAYeFGIfR35lCa6isVzB-JYtkN-p07.jpg", "imageSha256": "2d63fde1978c9e7d3f00fb5af269989fa5e9886e0b8686fe19611caa7a03460b",
      questions: [
        "batch-surgery-final-438-q7-s129", "batch-surgery-final-441-q21-s62", "batch-surgery-midterm-434-q13-s458",
        "surgery-midterm-q0431", "surgery-midterm-q0462", "surgery-midterm-q0611",
      ]},
    {"sourceId": "1MwWbo3gAYeFGIfR35lCa6isVzB-JYtkN", "page": 7, "relation": "direct", "quoteParts": ["If confirmed stone in CBD on USS or MRCP proceed to ERCP which will confirm this (diagnostic) and allow extraction of stones and sphincterotomy (therepeutic)"], "image": "lecture-media/surgery-445/1MwWbo3gAYeFGIfR35lCa6isVzB-JYtkN-p07.jpg", "imageSha256": "2d63fde1978c9e7d3f00fb5af269989fa5e9886e0b8686fe19611caa7a03460b",
      questions: [
        "surgery-midterm-q0432",
      ]},
    {"sourceId": "1MwWbo3gAYeFGIfR35lCa6isVzB-JYtkN", "page": 7, "relation": "direct", "quoteParts": ["In cases where suspect stone in CBD but USS indeterminate"], "image": "lecture-media/surgery-445/1MwWbo3gAYeFGIfR35lCa6isVzB-JYtkN-p07.jpg", "imageSha256": "2d63fde1978c9e7d3f00fb5af269989fa5e9886e0b8686fe19611caa7a03460b",
      questions: [
        "batch-surgery-midterm-434-q17-s462", "surgery-midterm-q0467",
      ]},
    {"sourceId": "1MwWbo3gAYeFGIfR35lCa6isVzB-JYtkN", "page": 7, "relation": "direct", "quoteParts": ["Infection of the bile duct due to obstrcution of bile flow", "Obstructive jaundice + infection → Cholangitis. Its symptoms include fever + right upper quadrant pain + jaundice.", "Managed with urgent ERCP as soon as possible, before the patient deteriorates and develops confusion + hypotension (collapse)."], "image": "lecture-media/surgery-445/1MwWbo3gAYeFGIfR35lCa6isVzB-JYtkN-p07.jpg", "imageSha256": "2d63fde1978c9e7d3f00fb5af269989fa5e9886e0b8686fe19611caa7a03460b",
      questions: [
        "batch-surgery-final-442-q34-s34", "surgery-midterm-q0422", "surgery-midterm-q0429",
      ]},
    {"sourceId": "1MwWbo3gAYeFGIfR35lCa6isVzB-JYtkN", "page": 7, "relation": "direct", "quoteParts": ["Jaundice + hypotension + confusion + right upper quadrant pain + fever → Typical complicated cholangitis, which is a life-threatening condition."], "image": "lecture-media/surgery-445/1MwWbo3gAYeFGIfR35lCa6isVzB-JYtkN-p07.jpg", "imageSha256": "2d63fde1978c9e7d3f00fb5af269989fa5e9886e0b8686fe19611caa7a03460b",
      questions: [
        "batch-surgery-final-439-q3-s70", "batch-surgery-midterm-433-q23-s504", "surgery-midterm-q0607",
        "surgery-midterm-q0619",
      ]},
    {"sourceId": "1MwWbo3gAYeFGIfR35lCa6isVzB-JYtkN", "page": 7, "relation": "direct", "quoteParts": ["Obstructive jaundice + infection → Cholangitis. Its symptoms include fever + right upper quadrant pain + jaundice.", "Managed with urgent ERCP as soon as possible, before the patient deteriorates and develops confusion + hypotension (collapse)."], "image": "lecture-media/surgery-445/1MwWbo3gAYeFGIfR35lCa6isVzB-JYtkN-p07.jpg", "imageSha256": "2d63fde1978c9e7d3f00fb5af269989fa5e9886e0b8686fe19611caa7a03460b",
      questions: [
        "batch-surgery-final-438-q27-s149", "surgery-midterm-q0614",
      ]},
    {"sourceId": "1MwWbo3gAYeFGIfR35lCa6isVzB-JYtkN", "page": 7, "relation": "direct", "quoteParts": ["Stone obstructing CBD", "Image findings -> Stones in gallbladder + Dilatation of biliary system indicating obstructive jaundice"], "image": "lecture-media/surgery-445/1MwWbo3gAYeFGIfR35lCa6isVzB-JYtkN-p07.jpg", "imageSha256": "2d63fde1978c9e7d3f00fb5af269989fa5e9886e0b8686fe19611caa7a03460b",
      questions: [
        "surgery-midterm-q0606",
      ]},
    {"sourceId": "1NzTkTWyZmtT3GdvxBeU5whfRthnSHRAJ", "page": 12, "relation": "direct", "quoteParts": ["To prevent platelets from sticking"], "image": "lecture-media/surgery-mid/1NzTkTWyZmtT3GdvxBeU5whfRthnSHRAJ-012.jpg", "imageSha256": "18693ab7d1b72fc79268dc10ead5e9dcb7e300a5ac23d867c26a9bfad4f70ddc", "note": "Current Team445/lecturer material checked but no sufficiently specific replacement found. Existing exact source retained; original Gift key unchanged.",
      questions: [
        "surgery-midterm-q0836",
      ]},
    {"sourceId": "1NzTkTWyZmtT3GdvxBeU5whfRthnSHRAJ", "page": 18, "relation": "related", "quoteParts": ["If there is ischemia, the priority is to treat the infection (foot care), and then revascularize the foot, if possible"], "image": "lecture-media/surgery-mid/1NzTkTWyZmtT3GdvxBeU5whfRthnSHRAJ-018.jpg", "imageSha256": "e7b9f0b4e49f2b7f3f1fbaa9b03d50c0c01b91a0c899ad2e0dc00425739e0248", "note": "Current Team445/lecturer material checked but no sufficiently specific replacement found. Existing exact source retained; original Gift key unchanged.",
      questions: [
        "surgery-midterm-q0835",
      ]},
    {"sourceId": "1NzTkTWyZmtT3GdvxBeU5whfRthnSHRAJ", "page": 25, "relation": "related", "quoteParts": ["Symptoms last for < 24 hours"], "image": "lecture-media/surgery-mid/1NzTkTWyZmtT3GdvxBeU5whfRthnSHRAJ-025.jpg", "imageSha256": "a8993dbb79f33214f0a1a84b7628afa9b47f1f4d28cceba759375c5f9432594f", "note": "Current Team445/lecturer material checked but no sufficiently specific replacement found. Existing exact source retained; original Gift key unchanged.",
      questions: [
        "batch-surgery-midterm-434-q22-s467", "surgery-midterm-q0892",
      ]},
    {"sourceId": "1NzTkTWyZmtT3GdvxBeU5whfRthnSHRAJ", "page": 26, "relation": "direct", "quoteParts": ["The origin of the internal carotid artery is most common site of atheroma formation."], "image": "lecture-media/surgery-mid/1NzTkTWyZmtT3GdvxBeU5whfRthnSHRAJ-026.jpg", "imageSha256": "76a1547f056e06c67e0df0a77b39766396b16ae2a8d9cb36ab52992ad082d142", "note": "Current Team445/lecturer material checked but no sufficiently specific replacement found. Existing exact source retained; original Gift key unchanged.",
      questions: [
        "batch-surgery-midterm-436-q35-s365", "batch-surgery-midterm-436-q36-s366", "surgery-midterm-q0884",
        "surgery-midterm-q0885",
      ]},
    {"sourceId": "1NzTkTWyZmtT3GdvxBeU5whfRthnSHRAJ", "page": 26, "relation": "related", "quoteParts": ["The origin of the internal carotid artery is most common site of atheroma formation."], "image": "lecture-media/surgery-mid/1NzTkTWyZmtT3GdvxBeU5whfRthnSHRAJ-026.jpg", "imageSha256": "76a1547f056e06c67e0df0a77b39766396b16ae2a8d9cb36ab52992ad082d142", "note": "Current Team445/lecturer material checked but no sufficiently specific replacement found. Existing exact source retained; original Gift key unchanged.",
      questions: [
        "batch-surgery-midterm-438-q70-s284", "surgery-midterm-q0875",
      ]},
    {"sourceId": "1NzTkTWyZmtT3GdvxBeU5whfRthnSHRAJ", "page": 27, "relation": "direct", "quoteParts": ["Doppler (duplex) ultrasound We check the peak systolic volume (PSV), End Diastolic Volume (EDV) to assess for stenosis."], "image": "lecture-media/surgery-mid/1NzTkTWyZmtT3GdvxBeU5whfRthnSHRAJ-027.jpg", "imageSha256": "0f60c5e07a998204ae3ec0428f33497adfc53a1676a4645ceeab54690fa493e0", "note": "Current Team445/lecturer material checked but no sufficiently specific replacement found. Existing exact source retained; original Gift key unchanged.",
      questions: [
        "batch-surgery-final-431-q43-s432", "batch-surgery-final-442-q18-s18", "surgery-midterm-q0856",
        "surgery-midterm-q0902",
      ]},
    {"sourceId": "1NzTkTWyZmtT3GdvxBeU5whfRthnSHRAJ", "page": 27, "relation": "direct", "quoteParts": ["If stenosis < 50%, → BMT only, since RCTs showed no benefit or even harm with intervention."], "image": "lecture-media/surgery-mid/1NzTkTWyZmtT3GdvxBeU5whfRthnSHRAJ-027.jpg", "imageSha256": "0f60c5e07a998204ae3ec0428f33497adfc53a1676a4645ceeab54690fa493e0", "note": "Current Team445/lecturer material checked but no sufficiently specific replacement found. Existing exact source retained; original Gift key unchanged.",
      questions: [
        "surgery-midterm-q0839",
      ]},
    {"sourceId": "1NzTkTWyZmtT3GdvxBeU5whfRthnSHRAJ", "page": 27, "relation": "related", "quoteParts": ["Computed tomographic angiography (CTA)"], "image": "lecture-media/surgery-mid/1NzTkTWyZmtT3GdvxBeU5whfRthnSHRAJ-027.jpg", "imageSha256": "0f60c5e07a998204ae3ec0428f33497adfc53a1676a4645ceeab54690fa493e0", "note": "Current Team445/lecturer material checked but no sufficiently specific replacement found. Existing exact source retained; original Gift key unchanged.",
      questions: [
        "batch-surgery-midterm-436-q54-s384", "batch-surgery-midterm-439-q63-s207", "surgery-midterm-q0867",
        "surgery-midterm-q0887",
      ]},
    {"sourceId": "1NzTkTWyZmtT3GdvxBeU5whfRthnSHRAJ", "page": 27, "relation": "related", "quoteParts": ["Magnetic resonance angiography (MRA) Computed tomographic angiography (CTA)"], "image": "lecture-media/surgery-mid/1NzTkTWyZmtT3GdvxBeU5whfRthnSHRAJ-027.jpg", "imageSha256": "0f60c5e07a998204ae3ec0428f33497adfc53a1676a4645ceeab54690fa493e0", "note": "Current Team445/lecturer material checked but no sufficiently specific replacement found. Existing exact source retained; original Gift key unchanged.",
      questions: [
        "batch-surgery-final-430-q18-s455", "surgery-midterm-q0904",
      ]},
    {"sourceId": "1NzTkTWyZmtT3GdvxBeU5whfRthnSHRAJ", "page": 28, "relation": "direct", "quoteParts": ["CEA with BMT is associated with a significant reduction in recurrent stroke compared with BMT alone."], "image": "lecture-media/surgery-mid/1NzTkTWyZmtT3GdvxBeU5whfRthnSHRAJ-028.jpg", "imageSha256": "9585060e85d6956d81e5d67ddc53ec71dba1869a6d55ca36bfff5817322801bb", "note": "Current Team445/lecturer material checked but no sufficiently specific replacement found. Existing exact source retained; original Gift key unchanged.",
      questions: [
        "batch-surgery-midterm-442-q16-s62", "surgery-midterm-q0855",
      ]},
    {"sourceId": "1NzTkTWyZmtT3GdvxBeU5whfRthnSHRAJ", "page": 28, "relation": "direct", "quoteParts": ["Patients with an occluded internal carotid artery are not candidates for carotid intervention"], "image": "lecture-media/surgery-mid/1NzTkTWyZmtT3GdvxBeU5whfRthnSHRAJ-028.jpg", "imageSha256": "9585060e85d6956d81e5d67ddc53ec71dba1869a6d55ca36bfff5817322801bb", "note": "Current Team445/lecturer material checked but no sufficiently specific replacement found. Existing exact source retained; original Gift key unchanged.",
      questions: [
        "surgery-midterm-q0840",
      ]},
    {"sourceId": "1Vn6cJftQ9-X1IrBoRDuaf0su6q9N19h8", "page": 2, "relation": "direct", "quoteParts": ["If it was within the basement membrane, it is carcinoma in situ."], "image": "lecture-media/surgery-445/1Vn6cJftQ9-X1IrBoRDuaf0su6q9N19h8-p02.jpg", "imageSha256": "e2e7f27eb993ae44d663c763ff1b5613e222704c48846d0db16e6d97f8fb1671",
      questions: [
        "batch-surgery-final-436-q4-s267",
      ]},
    {"sourceId": "1Vn6cJftQ9-X1IrBoRDuaf0su6q9N19h8", "page": 10, "relation": "related", "quoteParts": ["Adjuvant therapy: after surgery"], "image": "lecture-media/surgery-445/1Vn6cJftQ9-X1IrBoRDuaf0su6q9N19h8-p10.jpg", "imageSha256": "d6244be947c1f1ed28f694774c4d005114573c25959a55f1c73a8983e92062da", "note": "The lecture establishes the sequence of treatment. It gives no general rule to start chemotherapy after exactly two weeks.",
      questions: [
        "batch-surgery-midterm-433-q2-s483", "surgery-midterm-q0254",
      ]},
    {"sourceId": "1XCHk20UxoYR7Y-t7XpVwDCDPgxczLUzD", "page": 2, "relation": "direct", "quoteParts": ["normal artery without stenosis), The wave will be triphasic"], "image": "lecture-media/surgery-mid/1XCHk20UxoYR7Y-t7XpVwDCDPgxczLUzD-002.jpg", "imageSha256": "7db9851d862fd1c9f5e2edae17d475388b98e21d6d18b65de66f6e3cb9693dfc", "note": "Current Team445/lecturer material checked but no sufficiently specific replacement found. Existing exact source retained; original Gift key unchanged.",
      questions: [
        "batch-surgery-final-430-q32-s469", "batch-surgery-final-431-q40-s429", "batch-surgery-final-433-q43-s361",
        "surgery-midterm-q0895", "surgery-midterm-q0899", "surgery-midterm-q0907",
      ]},
    {"sourceId": "1XCHk20UxoYR7Y-t7XpVwDCDPgxczLUzD", "page": 5, "relation": "related", "quoteParts": ["Duplex Doppler Used to hear sounds, that reflect pulsation, and evaluate the physiology of the artery or vein."], "image": "lecture-media/surgery-mid/1XCHk20UxoYR7Y-t7XpVwDCDPgxczLUzD-005.jpg", "imageSha256": "b959d9c1d5cf4560a67de6af141fb2567403575811095396468d509b8bd2b0d5", "note": "Current Team445/lecturer material checked but no sufficiently specific replacement found. Existing exact source retained; original Gift key unchanged.",
      questions: [
        "batch-surgery-midterm-438-q72-s286", "batch-surgery-midterm-441-q39-s127", "surgery-midterm-q0860",
        "surgery-midterm-q0877",
      ]},
    {"sourceId": "1XCHk20UxoYR7Y-t7XpVwDCDPgxczLUzD", "page": 7, "relation": "direct", "quoteParts": ["Renal impairment & Nephropathy"], "image": "lecture-media/surgery-mid/1XCHk20UxoYR7Y-t7XpVwDCDPgxczLUzD-007.jpg", "imageSha256": "fe7c40c7b4db55e1b8e0621601c4b44445472070d47df39374f237a8e5dcfcb3", "note": "Current Team445/lecturer material checked but no sufficiently specific replacement found. Existing exact source retained; original Gift key unchanged.",
      questions: [
        "batch-surgery-midterm-438-q66-s280", "surgery-midterm-q0872",
      ]},
    {"sourceId": "1XCHk20UxoYR7Y-t7XpVwDCDPgxczLUzD", "page": 13, "relation": "related", "quoteParts": ["Duplex Ultrasound (Non invasive)"], "image": "lecture-media/surgery-mid/1XCHk20UxoYR7Y-t7XpVwDCDPgxczLUzD-013.jpg", "imageSha256": "e6e8f5b49803ee225fd8961e6f7fea66f357d033619e76728e190b4d82e09079", "note": "Current Team445/lecturer material checked but no sufficiently specific replacement found. Existing exact source retained; original Gift key unchanged.",
      questions: [
        "batch-surgery-midterm-441-q42-s130", "surgery-midterm-q0861",
      ]},
    {"sourceId": "1YrzFoEdVXULAfjG8tyGdbHor_IMvlrSY", "page": 3, "relation": "related", "quoteParts": ["Lesser curvature, near the incisura angularis"], "image": "lecture-media/surgery-445/1YrzFoEdVXULAfjG8tyGdbHor_IMvlrSY-p03.jpg", "imageSha256": "dfac65143f89bc37b2f433a2f7c6fbbcfe4fcc1dcf57b95b309a8dbc17061794", "note": "Locates incisura in the lesser-curvature region, but not its exact body-antrum junction in the extracted text.",
      questions: [
        "batch-surgery-final-434-q18-s315", "batch-surgery-midterm-433-q30-s511", "surgery-midterm-q0468",
        "surgery-midterm-q0474",
      ]},
    {"sourceId": "1YrzFoEdVXULAfjG8tyGdbHor_IMvlrSY", "page": 3, "relation": "related", "quoteParts": ["The two major causes are: 1-Helicobacter pylori infection.", "H. pylori produces urease, which converts urea into ammonia and carbon dioxide."], "image": "lecture-media/surgery-445/1YrzFoEdVXULAfjG8tyGdbHor_IMvlrSY-p03.jpg", "imageSha256": "dfac65143f89bc37b2f433a2f7c6fbbcfe4fcc1dcf57b95b309a8dbc17061794", "note": "Supports H.pylori-associated ulceration and urease testing; the antibiotic combination is an independent clinical explanation rather than a regimen stated here.",
      questions: [
        "batch-surgery-final-438-q15-s137", "surgery-midterm-q0437",
      ]},
    {"sourceId": "1YrzFoEdVXULAfjG8tyGdbHor_IMvlrSY", "page": 4, "relation": "direct", "quoteParts": ["Worsens shortly after eating", "Usually relieved by eating initially"], "image": "lecture-media/surgery-445/1YrzFoEdVXULAfjG8tyGdbHor_IMvlrSY-p04.jpg", "imageSha256": "457ae97331bbac1ada9384cfa1deaa74860619f2065e41a833c6e1a74880a354",
      questions: [
        "batch-surgery-midterm-436-q13-s344", "batch-surgery-midterm-436-q64-s394", "surgery-midterm-q0448",
        "surgery-midterm-q0797",
      ]},
    {"sourceId": "1YrzFoEdVXULAfjG8tyGdbHor_IMvlrSY", "page": 4, "relation": "related", "quoteParts": ["Hypersecretory conditions: e.g., Zollinger– Ellison syndrome, which causes excessive gastric acid secretion."], "image": "lecture-media/surgery-445/1YrzFoEdVXULAfjG8tyGdbHor_IMvlrSY-p04.jpg", "imageSha256": "457ae97331bbac1ada9384cfa1deaa74860619f2065e41a833c6e1a74880a354", "note": "Only acid-hypersecretion background; does not establish hyperparathyroidism treatment as the answer to this recalled ulcer-management item.",
      questions: [
        "batch-surgery-midterm-434-q9-s454", "surgery-midterm-q0459",
      ]},
    {"sourceId": "1YrzFoEdVXULAfjG8tyGdbHor_IMvlrSY", "page": 4, "relation": "related", "quoteParts": ["Hypersecretory conditions: e.g., Zollinger– Ellison syndrome, which causes excessive gastric acid secretion."], "image": "lecture-media/surgery-445/1YrzFoEdVXULAfjG8tyGdbHor_IMvlrSY-p04.jpg", "imageSha256": "457ae97331bbac1ada9384cfa1deaa74860619f2065e41a833c6e1a74880a354", "note": "Supports suspicion of acid hypersecretion; fasting gastrin interpretation and PPI caveats are clinical rather than explicitly taught here.",
      questions: [
        "batch-surgery-midterm-434-q10-s455", "surgery-midterm-q0460",
      ]},
    {"sourceId": "1YrzFoEdVXULAfjG8tyGdbHor_IMvlrSY", "page": 5, "relation": "direct", "quoteParts": ["Erect chest X-ray: may show free air under the diaphragm (pneumoperitoneum)."], "image": "lecture-media/surgery-445/1YrzFoEdVXULAfjG8tyGdbHor_IMvlrSY-p05.jpg", "imageSha256": "7d35b157d7d80d4ea3d9ad8bd1b811e8e4107824f6443ae0969daf9645bd7be8",
      questions: [
        "batch-surgery-midterm-432-q24-s550", "surgery-midterm-q0592",
      ]},
    {"sourceId": "1YrzFoEdVXULAfjG8tyGdbHor_IMvlrSY", "page": 5, "relation": "direct", "quoteParts": ["Peptic ulcer perforation is the penetration of an ulcer through the full thickness of the gastric or duodenal wall", "Signs of peritonitis: abdominal tenderness, guarding, rigidity, and rebound tenderness."], "image": "lecture-media/surgery-445/1YrzFoEdVXULAfjG8tyGdbHor_IMvlrSY-p05.jpg", "imageSha256": "7d35b157d7d80d4ea3d9ad8bd1b811e8e4107824f6443ae0969daf9645bd7be8",
      questions: [
        "batch-surgery-midterm-436-q55-s385", "surgery-midterm-q0428", "surgery-midterm-q0526",
      ]},
    {"sourceId": "1YrzFoEdVXULAfjG8tyGdbHor_IMvlrSY", "page": 5, "relation": "direct", "quoteParts": ["Simple closure with an omental patch (Graham patch)"], "image": "lecture-media/surgery-445/1YrzFoEdVXULAfjG8tyGdbHor_IMvlrSY-p05.jpg", "imageSha256": "7d35b157d7d80d4ea3d9ad8bd1b811e8e4107824f6443ae0969daf9645bd7be8",
      questions: [
        "batch-surgery-final-438-q43-s165", "surgery-midterm-q0591",
      ]},
    {"sourceId": "1YrzFoEdVXULAfjG8tyGdbHor_IMvlrSY", "page": 5, "relation": "direct", "quoteParts": ["Sudden, severe abdominal pain, usually beginning in the epigastric region and becoming generalized.", "Signs of peritonitis: abdominal tenderness, guarding, rigidity, and rebound tenderness."], "image": "lecture-media/surgery-445/1YrzFoEdVXULAfjG8tyGdbHor_IMvlrSY-p05.jpg", "imageSha256": "7d35b157d7d80d4ea3d9ad8bd1b811e8e4107824f6443ae0969daf9645bd7be8",
      questions: [
        "batch-surgery-final-439-q1-s68", "surgery-midterm-q0510",
      ]},
    {"sourceId": "1YrzFoEdVXULAfjG8tyGdbHor_IMvlrSY", "page": 6, "relation": "direct", "quoteParts": ["Endoscopy — detect and treat", "Aims: find the bleeding point, stop it, prevent recurrence."], "image": "lecture-media/surgery-445/1YrzFoEdVXULAfjG8tyGdbHor_IMvlrSY-p06.jpg", "imageSha256": "68a4e4bb55f5403e3b8b96b4b8c6706373509a27656d2c1c1ddbb8c2321b3ea7",
      questions: [
        "batch-surgery-midterm-433-q25-s506", "surgery-midterm-q0604",
      ]},
    {"sourceId": "1YrzFoEdVXULAfjG8tyGdbHor_IMvlrSY", "page": 6, "relation": "related", "quoteParts": ["FBC — may be normal immediately after an acute bleed; Hb falls after haemodilution."], "image": "lecture-media/surgery-445/1YrzFoEdVXULAfjG8tyGdbHor_IMvlrSY-p06.jpg", "imageSha256": "68a4e4bb55f5403e3b8b96b4b8c6706373509a27656d2c1c1ddbb8c2321b3ea7", "note": "Supports the limitation of initial hemoglobin, but does not establish postural BP as uniquely most sensitive among the original options.",
      questions: [
        "batch-surgery-final-439-q21-s88", "surgery-midterm-q0434",
      ]},
    {"sourceId": "1YrzFoEdVXULAfjG8tyGdbHor_IMvlrSY", "page": 7, "relation": "direct", "quoteParts": ["A sequel of peptic ulcer disease — inflammatory swelling or scarring with stenosis.", "Vomiting of undigested food, characteristically non-bile-stained"], "image": "lecture-media/surgery-445/1YrzFoEdVXULAfjG8tyGdbHor_IMvlrSY-p07.jpg", "imageSha256": "68379c3bd6e279fa724f160eee0d761c402aea0afc9f9c74e54951d8d1ec199a",
      questions: [
        "batch-surgery-midterm-432-q15-s541", "batch-surgery-midterm-433-q18-s499", "surgery-midterm-q0469",
        "surgery-midterm-q0479",
      ]},
    {"sourceId": "1YrzFoEdVXULAfjG8tyGdbHor_IMvlrSY", "page": 7, "relation": "direct", "quoteParts": ["Loss of gastric HCl in gastric outlet obstruction classically produces a hypochloraemic, hypokalaemic metabolic alkalosis"], "image": "lecture-media/surgery-445/1YrzFoEdVXULAfjG8tyGdbHor_IMvlrSY-p07.jpg", "imageSha256": "68379c3bd6e279fa724f160eee0d761c402aea0afc9f9c74e54951d8d1ec199a",
      questions: [
        "batch-surgery-final-432-q19-s383", "surgery-midterm-q0581",
      ]},
    {"sourceId": "1YrzFoEdVXULAfjG8tyGdbHor_IMvlrSY", "page": 7, "relation": "direct", "quoteParts": ["Succussion splash over the epigastrium when the patient is gently shaken."], "image": "lecture-media/surgery-445/1YrzFoEdVXULAfjG8tyGdbHor_IMvlrSY-p07.jpg", "imageSha256": "68379c3bd6e279fa724f160eee0d761c402aea0afc9f9c74e54951d8d1ec199a",
      questions: [
        "batch-surgery-final-439-q2-s69", "surgery-midterm-q0573",
      ]},
    {"sourceId": "1YrzFoEdVXULAfjG8tyGdbHor_IMvlrSY", "page": 8, "relation": "direct", "quoteParts": ["Chronic atrophic gastritis Loss of gastric glands; linked to H. pylori and pernicious anaemia"], "image": "lecture-media/surgery-445/1YrzFoEdVXULAfjG8tyGdbHor_IMvlrSY-p08.jpg", "imageSha256": "12182b837a77870563101044194b827a0e669c30203295bcd4a4ac235e26e81b",
      questions: [
        "batch-surgery-midterm-434-q8-s453", "surgery-midterm-q0458",
      ]},
    {"sourceId": "1YrzFoEdVXULAfjG8tyGdbHor_IMvlrSY", "page": 10, "relation": "direct", "quoteParts": ["Patients with alarm symptoms need an urgent OGD to exclude an upper GI tumour.", "history, examination, upper GI endoscopy and biopsy."], "image": "lecture-media/surgery-445/1YrzFoEdVXULAfjG8tyGdbHor_IMvlrSY-p10.jpg", "imageSha256": "c9107793dd760f94028ac07b1ece51f7d86f4a8751cd34aeec4f279708808116",
      questions: [
        "batch-surgery-final-438-q23-s145", "batch-surgery-midterm-432-q18-s544", "batch-surgery-midterm-433-q28-s509",
        "surgery-midterm-q0438", "surgery-midterm-q0473", "surgery-midterm-q0482",
      ]},
    {"sourceId": "1YrzFoEdVXULAfjG8tyGdbHor_IMvlrSY", "page": 13, "relation": "direct", "quoteParts": ["Gastritis Linked to alcohol overindulgence; NSAIDs; bile after Polya gastrectomy; ICU stress."], "image": "lecture-media/surgery-445/1YrzFoEdVXULAfjG8tyGdbHor_IMvlrSY-p13.jpg", "imageSha256": "fb1ec50d2085791c209a0ed31441c0939ee4097a6144312ffdc6a21853bfb279",
      questions: [
        "batch-surgery-final-442-q41-s41", "batch-surgery-midterm-433-q13-s494", "surgery-midterm-q0127",
      ]},
    {"sourceId": "1YrzFoEdVXULAfjG8tyGdbHor_IMvlrSY", "page": 14, "relation": "related", "quoteParts": ["Cullen sign (periumbilical) and Grey Turner sign (left flank) bruising = severe acute pancreatitis."], "image": "lecture-media/surgery-445/1YrzFoEdVXULAfjG8tyGdbHor_IMvlrSY-p14.jpg", "imageSha256": "81ba7219f1536c5f7cd39be583caff5134c27d97aa410777d460a8e2b318859a", "note": "Supports the anatomical distinction; the actual bank photograph establishes which sign is shown.",
      questions: [
        "batch-surgery-midterm-437-q27-s318", "surgery-midterm-q0442",
      ]},
    {"sourceId": "1YrzFoEdVXULAfjG8tyGdbHor_IMvlrSY", "page": 14, "relation": "related", "quoteParts": ["Pulsatile mass / bruit = aortic aneurysm."], "image": "lecture-media/surgery-445/1YrzFoEdVXULAfjG8tyGdbHor_IMvlrSY-p14.jpg", "imageSha256": "81ba7219f1536c5f7cd39be583caff5134c27d97aa410777d460a8e2b318859a", "note": "Supports the clinical warning in the current explanation; the recalled cough-related movement remains ambiguous.",
      questions: [
        "batch-surgery-midterm-443-q10-s10", "surgery-midterm-q0360",
      ]},
    {"sourceId": "1YrzFoEdVXULAfjG8tyGdbHor_IMvlrSY", "page": 15, "relation": "direct", "quoteParts": ["Paraoesophageal hernias can twist (volvulus)", "Borchardt’s triad"], "image": "lecture-media/surgery-445/1YrzFoEdVXULAfjG8tyGdbHor_IMvlrSY-p15.jpg", "imageSha256": "b88d7084d1057d90baf7eb951f5ad38b3a10bfb84fd98ee27d5b96501680ac65",
      questions: [
        "batch-surgery-midterm-434-q11-s456", "surgery-midterm-q0802",
      ]},
    {"sourceId": "1YrzFoEdVXULAfjG8tyGdbHor_IMvlrSY", "page": 15, "relation": "direct", "quoteParts": ["Paraoesophageal hernias can twist (volvulus) → obstruction or strangulation — an emergency (Borchardt’s triad): decompress with NG tube or endoscopy."], "image": "lecture-media/surgery-445/1YrzFoEdVXULAfjG8tyGdbHor_IMvlrSY-p15.jpg", "imageSha256": "b88d7084d1057d90baf7eb951f5ad38b3a10bfb84fd98ee27d5b96501680ac65",
      questions: [
        "batch-surgery-final-432-q20-s384", "surgery-midterm-q0582",
      ]},
    {"sourceId": "1Z84iHRSmNMVajcexAFMYUYidqimfS_jz", "page": 6, "relation": "direct", "quoteParts": ["Most common causes:", "Gallstones", "Alcohol"], "image": "lecture-media/surgery-445/1Z84iHRSmNMVajcexAFMYUYidqimfS_jz-p06.jpg", "imageSha256": "507266d60b6fd06a923ea0cca5aa73150391b0edb8b74da74970090efda4bf34",
      questions: [
        "batch-surgery-midterm-430-q23-s624", "surgery-midterm-q0494",
      ]},
    {"sourceId": "1Z84iHRSmNMVajcexAFMYUYidqimfS_jz", "page": 8, "relation": "direct", "quoteParts": ["Epigastric pain", "Constant", "Radiates to the back", "N&V"], "image": "lecture-media/surgery-445/1Z84iHRSmNMVajcexAFMYUYidqimfS_jz-p08.jpg", "imageSha256": "1137eaaca03f38d3285ea5327982064120be8a815d1d6476ae0d935118e918f3",
      questions: [
        "batch-surgery-midterm-430-q25-s626", "batch-surgery-midterm-431-q13-s583", "batch-surgery-midterm-431-q20-s590",
        "batch-surgery-midterm-436-q19-s350", "surgery-midterm-q0450", "surgery-midterm-q0490",
        "surgery-midterm-q0496", "surgery-midterm-q0548",
      ]},
    {"sourceId": "1Z84iHRSmNMVajcexAFMYUYidqimfS_jz", "page": 9, "relation": "related", "quoteParts": ["In sever pancreatitis, it may lead to bleeding."], "image": "lecture-media/surgery-445/1Z84iHRSmNMVajcexAFMYUYidqimfS_jz-p09.jpg", "imageSha256": "9115a90732c108500cfed75006de11a23d296d55d16474ff8db360ec09fed77d", "note": "Supports bleeding as a complication, not confirmation from isolated tachycardia or exact collection terminology.",
      questions: [
        "batch-surgery-final-437-q26-s198", "batch-surgery-final-437-q74-s246", "surgery-midterm-q0441",
        "surgery-midterm-q0443",
      ]},
    {"sourceId": "1Z84iHRSmNMVajcexAFMYUYidqimfS_jz", "page": 11, "relation": "related", "quoteParts": ["Hydration", "Analgesics", "Enteral feeding", "Abx?"], "image": "lecture-media/surgery-445/1Z84iHRSmNMVajcexAFMYUYidqimfS_jz-p11.jpg", "imageSha256": "5c2fa441ee04a65b620b5637e2d4e172d34e27d3b01118566a3cdcb17076fc5e", "note": "The lecturer asks whether antibiotics are needed without supplying the answer in this passage; the existing no-routine-prophylaxis explanation remains clinical.",
      questions: [
        "batch-surgery-midterm-431-q21-s591", "batch-surgery-midterm-435-q26-s421", "surgery-midterm-q0456",
        "surgery-midterm-q0491",
      ]},
    {"sourceId": "1Z84iHRSmNMVajcexAFMYUYidqimfS_jz", "page": 15, "relation": "related", "quoteParts": ["Epigastric pain", "Radiates to the back", "Weight loss", "Steatorrhea", "Development of DM", "Obstructive Jaundice"], "image": "lecture-media/surgery-445/1Z84iHRSmNMVajcexAFMYUYidqimfS_jz-p15.jpg", "imageSha256": "46df7997fa7e16c0e4917f06d0a3895d825eee50a582dae3303d22eaaa3e2220", "note": "Supports chronic-pancreatitis presentation; enzyme replacement, nerve block and interpretation of pale stools require additional clinical reasoning.",
      questions: [
        "batch-surgery-midterm-430-q32-s633", "batch-surgery-midterm-431-q23-s593", "batch-surgery-midterm-434-q16-s461",
        "surgery-midterm-q0465", "surgery-midterm-q0493", "surgery-midterm-q0498",
      ]},
    {"sourceId": "1Z84iHRSmNMVajcexAFMYUYidqimfS_jz", "page": 22, "relation": "direct", "quoteParts": ["Most common Presentation ( in the head): • Painless Jaundice"], "image": "lecture-media/surgery-445/1Z84iHRSmNMVajcexAFMYUYidqimfS_jz-p22.jpg", "imageSha256": "f7a2c2b3a1c0bd7284497a308d0dc9a809c5e903d37f68d185f0ab044da158da",
      questions: [
        "batch-surgery-midterm-436-q14-s345", "surgery-midterm-q0617",
      ]},
    {"sourceId": "1Z84iHRSmNMVajcexAFMYUYidqimfS_jz", "page": 22, "relation": "related", "quoteParts": ["Most common Presentation ( in the head): • Painless Jaundice"], "image": "lecture-media/surgery-445/1Z84iHRSmNMVajcexAFMYUYidqimfS_jz-p22.jpg", "imageSha256": "f7a2c2b3a1c0bd7284497a308d0dc9a809c5e903d37f68d185f0ab044da158da", "note": "Supports the intended malignant-obstruction pattern, but the recalled mixed/oddly printed liver tests do not confirm the cause.",
      questions: [
        "batch-surgery-final-430-q37-s474", "batch-surgery-midterm-430-q17-s619", "surgery-midterm-q0625",
        "surgery-midterm-q0626",
      ]},
    {"sourceId": "1ZrgW74yPq1GNxXWlSdC2xQkdkBdS9v16", "page": 8, "relation": "related", "quoteParts": ["If external pressure is anticipated, large-bore needles are recommended for venous access"], "image": "lecture-media/surgery-445/1ZrgW74yPq1GNxXWlSdC2xQkdkBdS9v16-p08.jpg", "imageSha256": "881a93ab7d5d1e4103e4fc6360a153a3af3b8f32dc0f73ddcacbd7f8f7bb7ddf", "note": "The lecture supports using large-bore access under pressure. It does not rank the catheters in the options by flow rate.",
      questions: [
        "batch-surgery-midterm-438-q15-s229", "surgery-midterm-q0024",
      ]},
    {"sourceId": "1ZrgW74yPq1GNxXWlSdC2xQkdkBdS9v16", "page": 11, "relation": "direct", "quoteParts": ["ongoing hemorrhage and unstable vital signs despite adequate fluid resuscitation"], "image": "lecture-media/surgery-mid/1ZrgW74yPq1GNxXWlSdC2xQkdkBdS9v16-011.jpg", "imageSha256": "873bec1c01bd9fc9717ff586ce7d1c718554f4497f6ef928df95dd70ce4b0964",
      questions: [
        "batch-surgery-midterm-442-q27-s73", "surgery-midterm-q0306",
      ]},
    {"sourceId": "1ZrgW74yPq1GNxXWlSdC2xQkdkBdS9v16", "page": 12, "relation": "related", "quoteParts": ["Platelets are given when the count drops low enough", "most often given specifically to replace fibrinogen when levels drop too low"], "image": "lecture-media/surgery-mid/1ZrgW74yPq1GNxXWlSdC2xQkdkBdS9v16-012.jpg", "imageSha256": "bf5f1a2234fc20cb5116f542ecd6815ac49850497acfb294d9421ab377d07bb2", "note": "The slide ties component use to clinical bleeding risk and coagulation deficits. The question does not establish a need for routine preventive transfusion.",
      questions: [
        "batch-surgery-midterm-439-q14-s158", "batch-surgery-midterm-441-q15-s102", "surgery-midterm-q0311",
        "surgery-midterm-q0313",
      ]},
    {"sourceId": "1aWUte5mNyVw9wQ-vg2Sbeme-d0oV8cxK", "page": 4, "relation": "direct", "quoteParts": ["ALARM SYMPTOMS — warrant prompt endoscopy to exclude malignancy: Dysphagia · Odynophagia · Unintentional weight loss · GI bleeding or iron-deficiency anemia (hemoglobin drops) · Persistent vomiting · New onset after age 50"], "image": "lecture-media/surgery-mid/1aWUte5mNyVw9wQ-vg2Sbeme-d0oV8cxK-004.jpg", "imageSha256": "d94c821a2d69358a82967bec96c45c5ac00fbc15796a68d6f52cf3f02acd5614",
      questions: [
        "surgery-midterm-q0780",
      ]},
    {"sourceId": "1aWUte5mNyVw9wQ-vg2Sbeme-d0oV8cxK", "page": 4, "relation": "direct", "quoteParts": ["Barrett's Esophagus: Metaplasia of squamous to columnar epithelium — a precursor to esophageal adenocarcinoma; requires surveillance"], "image": "lecture-media/surgery-mid/1aWUte5mNyVw9wQ-vg2Sbeme-d0oV8cxK-004.jpg", "imageSha256": "d94c821a2d69358a82967bec96c45c5ac00fbc15796a68d6f52cf3f02acd5614",
      questions: [
        "batch-surgery-midterm-438-q31-s245", "batch-surgery-midterm-441-q51-s139", "surgery-midterm-q0776",
        "surgery-midterm-q0786", "surgery-midterm-q0791",
      ]},
    {"sourceId": "1aWUte5mNyVw9wQ-vg2Sbeme-d0oV8cxK", "page": 4, "relation": "related", "quoteParts": ["Barrett's Esophagus: Metaplasia of squamous to columnar epithelium"], "image": "lecture-media/surgery-mid/1aWUte5mNyVw9wQ-vg2Sbeme-d0oV8cxK-004.jpg", "imageSha256": "d94c821a2d69358a82967bec96c45c5ac00fbc15796a68d6f52cf3f02acd5614", "note": "The current page does not address goblet-cell absence and does not establish reflux esophagitis from that absence. This passage is definition context only.",
      questions: [
        "surgery-midterm-q0765",
      ]},
    {"sourceId": "1aWUte5mNyVw9wQ-vg2Sbeme-d0oV8cxK", "page": 4, "relation": "related", "quoteParts": ["Barrett's Esophagus: Metaplasia of squamous to columnar epithelium — a precursor to esophageal adenocarcinoma; requires surveillance"], "image": "lecture-media/surgery-mid/1aWUte5mNyVw9wQ-vg2Sbeme-d0oV8cxK-004.jpg", "imageSha256": "d94c821a2d69358a82967bec96c45c5ac00fbc15796a68d6f52cf3f02acd5614",
      questions: [
        "batch-surgery-midterm-432-q21-s547", "batch-surgery-midterm-439-q53-s197", "surgery-midterm-q0789",
        "surgery-midterm-q0805",
      ]},
    {"sourceId": "1aWUte5mNyVw9wQ-vg2Sbeme-d0oV8cxK", "page": 4, "relation": "related", "quoteParts": ["typical symptoms + response to an empiric PPI trial is often sufficient"], "image": "lecture-media/surgery-mid/1aWUte5mNyVw9wQ-vg2Sbeme-d0oV8cxK-004.jpg", "imageSha256": "d94c821a2d69358a82967bec96c45c5ac00fbc15796a68d6f52cf3f02acd5614", "note": "The source supports acid suppression for reflux but does not specifically identify antacids among the original options.",
      questions: [
        "batch-surgery-midterm-442-q26-s72", "surgery-midterm-q0778",
      ]},
    {"sourceId": "1aWUte5mNyVw9wQ-vg2Sbeme-d0oV8cxK", "page": 5, "relation": "direct", "quoteParts": ["Both GEJ and fundus herniate, combination of I and II"], "image": "lecture-media/surgery-mid/1aWUte5mNyVw9wQ-vg2Sbeme-d0oV8cxK-005.jpg", "imageSha256": "a83716ae3e75068f3dfe55ada3a10d306a3e8286643a4cface882527b5cbffde",
      questions: [
        "batch-surgery-midterm-437-q23-s314", "surgery-midterm-q0387",
      ]},
    {"sourceId": "1aWUte5mNyVw9wQ-vg2Sbeme-d0oV8cxK", "page": 5, "relation": "direct", "quoteParts": ["Laparoscopic Nissen Fundoplication 360° wrap — the standard of care for normal esophageal motility"], "image": "lecture-media/surgery-mid/1aWUte5mNyVw9wQ-vg2Sbeme-d0oV8cxK-005.jpg", "imageSha256": "a83716ae3e75068f3dfe55ada3a10d306a3e8286643a4cface882527b5cbffde",
      questions: [
        "batch-surgery-midterm-436-q10-s341", "surgery-midterm-q0446",
      ]},
    {"sourceId": "1aWUte5mNyVw9wQ-vg2Sbeme-d0oV8cxK", "page": 6, "relation": "direct", "quoteParts": ["Barium esophagram: Dilated esophagus with distal tapering — the classic \"bird's beak\" or \"rat tail\" sign, plus absent peristalsis"], "image": "lecture-media/surgery-mid/1aWUte5mNyVw9wQ-vg2Sbeme-d0oV8cxK-006.jpg", "imageSha256": "bf3c1d787ad952a7df9e94c22cb71e09e80808da2e147a504cf7a03929cdc5d0",
      questions: [
        "batch-surgery-final-442-q21-s21", "surgery-midterm-q0774",
      ]},
    {"sourceId": "1aWUte5mNyVw9wQ-vg2Sbeme-d0oV8cxK", "page": 6, "relation": "direct", "quoteParts": ["Esophageal manometry: The gold standard for diagnosis (ChicagoClassification)"], "image": "lecture-media/surgery-mid/1aWUte5mNyVw9wQ-vg2Sbeme-d0oV8cxK-006.jpg", "imageSha256": "bf3c1d787ad952a7df9e94c22cb71e09e80808da2e147a504cf7a03929cdc5d0",
      questions: [
        "batch-surgery-final-437-q22-s194", "batch-surgery-final-437-q72-s244", "batch-surgery-midterm-435-q18-s413",
        "batch-surgery-midterm-441-q50-s138", "batch-surgery-midterm-441-q53-s141", "surgery-midterm-q0768",
        "surgery-midterm-q0783", "surgery-midterm-q0785", "surgery-midterm-q0793",
        "surgery-midterm-q0795", "surgery-midterm-q0800",
      ]},
    {"sourceId": "1aWUte5mNyVw9wQ-vg2Sbeme-d0oV8cxK", "page": 6, "relation": "direct", "quoteParts": ["Key distinguishing feature: progressive dysphagia to BOTH solids AND liquids from onset"], "image": "lecture-media/surgery-mid/1aWUte5mNyVw9wQ-vg2Sbeme-d0oV8cxK-006.jpg", "imageSha256": "bf3c1d787ad952a7df9e94c22cb71e09e80808da2e147a504cf7a03929cdc5d0",
      questions: [
        "batch-surgery-midterm-431-q14-s584", "surgery-midterm-q0806",
      ]},
    {"sourceId": "1aWUte5mNyVw9wQ-vg2Sbeme-d0oV8cxK", "page": 6, "relation": "direct", "quoteParts": ["Result: failure of LES relaxation with swallowing, plus progressive loss of esophageal peristalsis"], "image": "lecture-media/surgery-mid/1aWUte5mNyVw9wQ-vg2Sbeme-d0oV8cxK-006.jpg", "imageSha256": "bf3c1d787ad952a7df9e94c22cb71e09e80808da2e147a504cf7a03929cdc5d0",
      questions: [
        "batch-surgery-midterm-442-q6-s52", "surgery-midterm-q0772",
      ]},
    {"sourceId": "1aWUte5mNyVw9wQ-vg2Sbeme-d0oV8cxK", "page": 6, "relation": "related", "quoteParts": ["dysphagia to BOTH solids and liquids is the single most important clue that distinguishes it from a structural , mechanical lesion."], "image": "lecture-media/surgery-mid/1aWUte5mNyVw9wQ-vg2Sbeme-d0oV8cxK-006.jpg", "imageSha256": "bf3c1d787ad952a7df9e94c22cb71e09e80808da2e147a504cf7a03929cdc5d0",
      questions: [
        "surgery-midterm-q0775",
      ]},
    {"sourceId": "1aWUte5mNyVw9wQ-vg2Sbeme-d0oV8cxK", "page": 8, "relation": "direct", "quoteParts": ["Chest pain common regurgitation of undigested food Example causes Peptic stricture esophageal web/ring tumor Achalasia diffuse esophageal spasm scleroderma"], "image": "lecture-media/surgery-mid/1aWUte5mNyVw9wQ-vg2Sbeme-d0oV8cxK-008.jpg", "imageSha256": "7f5c8f45df883041753554d8cee808f35d3fd5f34b4d840483e17c2e80fa62c3",
      questions: [
        "batch-surgery-midterm-430-q22-s623", "surgery-midterm-q0810",
      ]},
    {"sourceId": "1aWUte5mNyVw9wQ-vg2Sbeme-d0oV8cxK", "page": 8, "relation": "direct", "quoteParts": ["Upper Endoscopy First-line - direct visualization, biopsy, and therapeutic dilation if needed"], "image": "lecture-media/surgery-mid/1aWUte5mNyVw9wQ-vg2Sbeme-d0oV8cxK-008.jpg", "imageSha256": "7f5c8f45df883041753554d8cee808f35d3fd5f34b4d840483e17c2e80fa62c3",
      questions: [
        "batch-surgery-midterm-435-q13-s408", "surgery-midterm-q0799",
      ]},
    {"sourceId": "1aWUte5mNyVw9wQ-vg2Sbeme-d0oV8cxK", "page": 8, "relation": "related", "quoteParts": ["odynophagia if inflammatory"], "image": "lecture-media/surgery-mid/1aWUte5mNyVw9wQ-vg2Sbeme-d0oV8cxK-008.jpg", "imageSha256": "7f5c8f45df883041753554d8cee808f35d3fd5f34b4d840483e17c2e80fa62c3", "note": "Supports painful swallowing with inflammatory injury; it does not quantify the most common presentation of esophageal ulcer.",
      questions: [
        "batch-surgery-midterm-443-q9-s9", "surgery-midterm-q0770",
      ]},
    {"sourceId": "1aWUte5mNyVw9wQ-vg2Sbeme-d0oV8cxK", "page": 9, "relation": "direct", "quoteParts": ["Progressive dysphagia, solids then liquids"], "image": "lecture-media/surgery-mid/1aWUte5mNyVw9wQ-vg2Sbeme-d0oV8cxK-009.jpg", "imageSha256": "37f56c449b9a87be93bd7633dac26eed528ac029566a7d1e6461ca353e40bf72",
      questions: [
        "surgery-midterm-444-gift-q20",
      ]},
    {"sourceId": "1aWUte5mNyVw9wQ-vg2Sbeme-d0oV8cxK", "page": 9, "relation": "direct", "quoteParts": ["Progressive dysphagia, solids then liquids typically a LATE symptom"], "image": "lecture-media/surgery-mid/1aWUte5mNyVw9wQ-vg2Sbeme-d0oV8cxK-009.jpg", "imageSha256": "37f56c449b9a87be93bd7633dac26eed528ac029566a7d1e6461ca353e40bf72",
      questions: [
        "batch-surgery-final-431-q46-s435", "surgery-midterm-q0808",
      ]},
    {"sourceId": "1aWUte5mNyVw9wQ-vg2Sbeme-d0oV8cxK", "page": 9, "relation": "related", "quoteParts": ["Progressive dysphagia, solids then liquids typically a LATE symptom"], "image": "lecture-media/surgery-mid/1aWUte5mNyVw9wQ-vg2Sbeme-d0oV8cxK-009.jpg", "imageSha256": "37f56c449b9a87be93bd7633dac26eed528ac029566a7d1e6461ca353e40bf72", "note": "The question says early cancer; this passage explicitly describes dysphagia as a late symptom and does not prove an early presentation.",
      questions: [
        "batch-surgery-midterm-438-q30-s244", "surgery-midterm-q0790",
      ]},
    {"sourceId": "1aWUte5mNyVw9wQ-vg2Sbeme-d0oV8cxK", "page": 10, "relation": "direct", "quoteParts": ["Palliative chemotherapy targeted/immunotherapy esophageal stenting to palliate dysphagia"], "image": "lecture-media/surgery-mid/1aWUte5mNyVw9wQ-vg2Sbeme-d0oV8cxK-010.jpg", "imageSha256": "f8c24836cd027067640016c8f8059668d2277a023686ab8551a668bbac584ec8",
      questions: [
        "batch-surgery-midterm-442-q34-s80", "surgery-midterm-q0779",
      ]},
    {"sourceId": "1aWUte5mNyVw9wQ-vg2Sbeme-d0oV8cxK", "page": 10, "relation": "related", "quoteParts": ["followed by esophagectomy - Ivor Lewis, McKeown (3-field), or transhiatal approach; minimally invasive and robotic techniques increasingly used"], "image": "lecture-media/surgery-mid/1aWUte5mNyVw9wQ-vg2Sbeme-d0oV8cxK-010.jpg", "imageSha256": "f8c24836cd027067640016c8f8059668d2277a023686ab8551a668bbac584ec8", "note": "The staging and treatment passage does not specify the full T/N staging needed to choose a regimen for every localized tumor.",
      questions: [
        "surgery-midterm-q0767",
      ]},
    {"sourceId": "1b703sUhMT1xLOny3MpZFwWynali4xFwN", "page": 4, "relation": "direct", "quoteParts": ["III Prolapse → manual reduction"], "image": "lecture-media/surgery-445/1b703sUhMT1xLOny3MpZFwWynali4xFwN-p04.jpg", "imageSha256": "69ff5afce140c41569b940d33af70a0966b00e42266413e85189ff896f404e50",
      questions: [
        "batch-surgery-final-437-q69-s241", "batch-surgery-midterm-435-q17-s412", "surgery-midterm-q0638",
        "surgery-midterm-q0642",
      ]},
    {"sourceId": "1b703sUhMT1xLOny3MpZFwWynali4xFwN", "page": 6, "relation": "direct", "quoteParts": ["Severe sharp pain with defecation"], "image": "lecture-media/surgery-445/1b703sUhMT1xLOny3MpZFwWynali4xFwN-p06.jpg", "imageSha256": "c129dafe7d0b3ffdcf8e38a10e59e6f58cdf04bda08dff828bb3bdc6bb9829bb",
      questions: [
        "batch-surgery-midterm-430-q27-s628", "surgery-midterm-q0648",
      ]},
    {"sourceId": "1b703sUhMT1xLOny3MpZFwWynali4xFwN", "page": 6, "relation": "direct", "quoteParts": ["Severe sharp pain with defecation", "Bright-red bleeding"], "image": "lecture-media/surgery-445/1b703sUhMT1xLOny3MpZFwWynali4xFwN-p06.jpg", "imageSha256": "c129dafe7d0b3ffdcf8e38a10e59e6f58cdf04bda08dff828bb3bdc6bb9829bb",
      questions: [
        "surgery-midterm-q0634",
      ]},
    {"sourceId": "1b703sUhMT1xLOny3MpZFwWynali4xFwN", "page": 6, "relation": "direct", "quoteParts": ["Severe sharp pain with defecation", "We treat them with CCB, or we can give a cream to help with the spasm, Botox injections"], "image": "lecture-media/surgery-445/1b703sUhMT1xLOny3MpZFwWynali4xFwN-p06.jpg", "imageSha256": "c129dafe7d0b3ffdcf8e38a10e59e6f58cdf04bda08dff828bb3bdc6bb9829bb",
      questions: [
        "batch-surgery-midterm-437-q15-s306", "surgery-midterm-q0636",
      ]},
    {"sourceId": "1b703sUhMT1xLOny3MpZFwWynali4xFwN", "page": 6, "relation": "related", "quoteParts": ["Common Typical Areas: • Midline’s • Anterior midline • Posterior midline"], "image": "lecture-media/surgery-445/1b703sUhMT1xLOny3MpZFwWynali4xFwN-p06.jpg", "imageSha256": "c129dafe7d0b3ffdcf8e38a10e59e6f58cdf04bda08dff828bb3bdc6bb9829bb", "note": "Both midline sites are taught; relative posterior predominance is not established by this list.",
      questions: [
        "batch-surgery-midterm-430-q26-s627", "surgery-midterm-q0647",
      ]},
    {"sourceId": "1b703sUhMT1xLOny3MpZFwWynali4xFwN", "page": 7, "relation": "related", "quoteParts": ["Recurrent, multiple, complex, or nonhealing fistulas: Crohn’s disease, malignancy, tuberculosis, trauma, or prior surgery."], "image": "lecture-media/surgery-445/1b703sUhMT1xLOny3MpZFwWynali4xFwN-p07.jpg", "imageSha256": "a5795536fa9649a795394bdbe96172e1225eabec449795537348d8358d313fe8", "note": "Current445 establishes complexity/secondary causes, but does not teach seton selection in this passage.",
      questions: [
        "batch-surgery-midterm-435-q16-s411", "surgery-midterm-q0641",
      ]},
    {"sourceId": "1b703sUhMT1xLOny3MpZFwWynali4xFwN", "page": 7, "relation": "related", "quoteParts": ["Recurrent, multiple, complex, or nonhealing fistulas: Crohn’s disease, malignancy, tuberculosis, trauma, or prior surgery."], "image": "lecture-media/surgery-445/1b703sUhMT1xLOny3MpZFwWynali4xFwN-p07.jpg", "imageSha256": "a5795536fa9649a795394bdbe96172e1225eabec449795537348d8358d313fe8", "note": "Directly supports investigation for secondary Crohn disease; ileocolonoscopy and uveitis associations are clinical additions.",
      questions: [
        "batch-surgery-midterm-437-q26-s317", "surgery-midterm-q0637",
      ]},
    {"sourceId": "1b703sUhMT1xLOny3MpZFwWynali4xFwN", "page": 8, "relation": "related", "quoteParts": ["Acquired inflammatory disease of the natal cleft, usually in young adults.", "Chronic disease: intermittent serous or purulent drainage from pits or secondary openings."], "image": "lecture-media/surgery-445/1b703sUhMT1xLOny3MpZFwWynali4xFwN-p08.jpg", "imageSha256": "654df086235f664431cd232ca7676393ab282ce5ac4c95e06fa085d263ec3506", "note": "Supports pilonidal diagnosis; tract-directed procedure choice and excision are clinical, because treatment is not specified in this teaching passage.",
      questions: [
        "batch-surgery-final-437-q70-s242", "surgery-midterm-q0639",
      ]},
    {"sourceId": "1b703sUhMT1xLOny3MpZFwWynali4xFwN", "page": 8, "relation": "related", "quoteParts": ["Typical finding: one or more midline pits in the upper natal cleft", "Acute disease: painful fluctuant swelling/abscess.", "Chronic disease: intermittent serous or purulent drainage from pits or secondary openings."], "image": "lecture-media/surgery-445/1b703sUhMT1xLOny3MpZFwWynali4xFwN-p08.jpg", "imageSha256": "654df086235f664431cd232ca7676393ab282ce5ac4c95e06fa085d263ec3506", "note": "Supports the disease pattern but does not choose excision versus immediate drainage for the original photograph; preserve existing clinical timing caveats.",
      questions: [
        "batch-surgery-midterm-437-q16-s307", "batch-surgery-midterm-437-q28-s319", "surgery-midterm-q0386",
        "surgery-midterm-q0390",
      ]},
    {"sourceId": "1b703sUhMT1xLOny3MpZFwWynali4xFwN", "page": 9, "relation": "direct", "quoteParts": ["Acute painful perianal lump", "Thrombosed external hemorrhoid", "Constant progressive pain + tender swelling", "Perianal abscess"], "image": "lecture-media/surgery-445/1b703sUhMT1xLOny3MpZFwWynali4xFwN-p09.jpg", "imageSha256": "48612ea436162b514e720fa41889ab785fbaa40eb730ad2343be8b13daf2576b",
      questions: [
        "batch-surgery-final-436-q30-s293", "surgery-midterm-q0640",
      ]},
    {"sourceId": "1b703sUhMT1xLOny3MpZFwWynali4xFwN", "page": 10, "relation": "direct", "quoteParts": ["left lateral, right anterior right posterior"], "image": "lecture-media/surgery-445/1b703sUhMT1xLOny3MpZFwWynali4xFwN-p10.jpg", "imageSha256": "644e35f826703d0dd61c78b7cfd3067ca696c595d6fd6bdfd1f9f7df900bcd9e",
      questions: [
        "batch-surgery-midterm-430-q28-s629", "surgery-midterm-q0649",
      ]},
    {"sourceId": "1bG_4DexMcLkb4LlEIuco6p-T7XKErB1d", "page": 4, "relation": "related", "quoteParts": ["First marker of Malnutrition is Prealbumin"], "image": "lecture-media/surgery-445/1bG_4DexMcLkb4LlEIuco6p-T7XKErB1d-p04.jpg", "imageSha256": "21da826d462a0404edec95aa28b318253101a50a7924134f843cd6e7b7c30d28", "note": "The lecture gives the traditional answer. In the acute stress response, prealbumin also reflects inflammation and cannot by itself establish malnutrition.",
      questions: [
        "surgery-midterm-q0275",
      ]},
    {"sourceId": "1bG_4DexMcLkb4LlEIuco6p-T7XKErB1d", "page": 5, "relation": "direct", "quoteParts": ["GI tract cannot be used adequately", "Used when enteral feeding is not possible."], "image": "lecture-media/surgery-mid/1bG_4DexMcLkb4LlEIuco6p-T7XKErB1d-005.jpg", "imageSha256": "dde854c6194e87e2974f28e96fa959af02e5a4fa92b4e449654f814cd734ffc1", "note": "The choice of parenteral nutrition applies when bowel function prevents adequate enteral feeding.",
      questions: [
        "batch-surgery-final-433-q35-s353", "batch-surgery-final-437-q79-s251",
      ]},
    {"sourceId": "1bG_4DexMcLkb4LlEIuco6p-T7XKErB1d", "page": 5, "relation": "direct", "quoteParts": ["maintains gut integrity"], "image": "lecture-media/surgery-mid/1bG_4DexMcLkb4LlEIuco6p-T7XKErB1d-005.jpg", "imageSha256": "dde854c6194e87e2974f28e96fa959af02e5a4fa92b4e449654f814cd734ffc1",
      questions: [
        "batch-surgery-final-430-q25-s462", "batch-surgery-final-431-q38-s427",
      ]},
    {"sourceId": "1bG_4DexMcLkb4LlEIuco6p-T7XKErB1d", "page": 5, "relation": "related", "quoteParts": ["Allows controlled delivery of calories/protein", "Hyperglycemia"], "image": "lecture-media/surgery-mid/1bG_4DexMcLkb4LlEIuco6p-T7XKErB1d-005.jpg", "imageSha256": "dde854c6194e87e2974f28e96fa959af02e5a4fa92b4e449654f814cd734ffc1", "note": "The lecture discusses calories and metabolic complications of parenteral feeding. It does not establish the mechanism of carbon dioxide production.",
      questions: [
        "batch-surgery-final-431-q37-s426",
      ]},
    {"sourceId": "1bG_4DexMcLkb4LlEIuco6p-T7XKErB1d", "page": 5, "relation": "related", "quoteParts": ["through small peripheral veins"], "image": "lecture-media/surgery-mid/1bG_4DexMcLkb4LlEIuco6p-T7XKErB1d-005.jpg", "imageSha256": "dde854c6194e87e2974f28e96fa959af02e5a4fa92b4e449654f814cd734ffc1", "note": "The lecture discusses how venous access limits what can be given. It does not specify a numerical osmolarity threshold.",
      questions: [
        "batch-surgery-final-431-q39-s428", "batch-surgery-final-433-q41-s359", "batch-surgery-final-442-q5-s5",
        "surgery-midterm-q0071",
      ]},
    {"sourceId": "1ejpTKaEGjbuzacqJtd5DNHG2dFGtaOd7", "page": 25, "relation": "direct", "quoteParts": ["Left main equivalent (proximal LAD & proximal Cx more than 70%).", "3-vessel disease with left ventricular dysfunction/Diabetes."], "image": "lecture-media/surgery-445/1ejpTKaEGjbuzacqJtd5DNHG2dFGtaOd7-p25.jpg", "imageSha256": "e21e3fe4362e1c7b1452afc9cbc0fbab5cd20033679c012421e79fc6c6c7c22e", "note": "Supports CABG for the stated anatomic/severity patterns.",
      questions: [
        "batch-surgery-final-437-q86-s258", "batch-surgery-midterm-439-q46-s190", "surgery-midterm-q0821",
        "surgery-midterm-q0827",
      ]},
    {"sourceId": "1ejpTKaEGjbuzacqJtd5DNHG2dFGtaOd7", "page": 25, "relation": "related", "quoteParts": ["Left main disease more than 50%."], "image": "lecture-media/surgery-445/1ejpTKaEGjbuzacqJtd5DNHG2dFGtaOd7-p25.jpg", "imageSha256": "e21e3fe4362e1c7b1452afc9cbc0fbab5cd20033679c012421e79fc6c6c7c22e", "note": "Shows significance of left-main disease, but not a comparative ranking of all coronary occlusions.",
      questions: [
        "surgery-midterm-q0824",
      ]},
    {"sourceId": "1ejpTKaEGjbuzacqJtd5DNHG2dFGtaOd7", "page": 25, "relation": "related", "quoteParts": ["Left main equivalent (proximal LAD & proximal Cx more than 70%).", "3-vessel disease with left ventricular dysfunction/Diabetes."], "image": "lecture-media/surgery-445/1ejpTKaEGjbuzacqJtd5DNHG2dFGtaOd7-p25.jpg", "imageSha256": "e21e3fe4362e1c7b1452afc9cbc0fbab5cd20033679c012421e79fc6c6c7c22e", "note": "A single named coronary artery without stenosis details does not alone establish an absolute CABG indication.",
      questions: [
        "batch-surgery-midterm-441-q56-s144", "surgery-midterm-q0820",
      ]},
    {"sourceId": "1ejpTKaEGjbuzacqJtd5DNHG2dFGtaOd7", "page": 28, "relation": "related", "quoteParts": ["Internal thoracic artery"], "image": "lecture-media/surgery-445/1ejpTKaEGjbuzacqJtd5DNHG2dFGtaOd7-p28.jpg", "imageSha256": "df6d08e7af436b27599dfdf513730a25d993adb3a12847bf3c8191384b8c298a", "note": "This slide identifies the arterial conduit but does not explicitly compare long-term patency; retain the older comparative source as supporting evidence.",
      questions: [
        "batch-surgery-midterm-430-q46-s647", "surgery-midterm-q0813", "surgery-midterm-q0831",
      ]},
    {"sourceId": "1ejpTKaEGjbuzacqJtd5DNHG2dFGtaOd7", "page": 36, "relation": "direct", "quoteParts": ["Mitral valve replacement ( if the leaflets are calcified and fibrotic)."], "image": "lecture-media/surgery-445/1ejpTKaEGjbuzacqJtd5DNHG2dFGtaOd7-p36.jpg", "imageSha256": "d38b2d7086e18411b9cd1bb82637e69b12d96c3b519b8bf67d2d29fb4d74bfc9",
      questions: [
        "batch-surgery-midterm-436-q28-s359", "surgery-midterm-q0748",
      ]},
    {"sourceId": "1ejpTKaEGjbuzacqJtd5DNHG2dFGtaOd7", "page": 39, "relation": "related", "quoteParts": ["Mitral Regurgitation", "Rheumatic"], "image": "lecture-media/surgery-445/1ejpTKaEGjbuzacqJtd5DNHG2dFGtaOd7-p39.jpg", "imageSha256": "54a586b27ca1b1e2ae46cc26a03f9288df64febdbf2520e367cb1ca23322b49b", "note": "Names rheumatic etiology but does not establish which valve lesion is most common one year after fever.",
      questions: [
        "batch-surgery-midterm-439-q49-s193", "surgery-midterm-q0822",
      ]},
    {"sourceId": "1ejpTKaEGjbuzacqJtd5DNHG2dFGtaOd7", "page": 54, "relation": "related", "quoteParts": ["Mechanical", "Best durability", "Anticoagulation lifetime"], "image": "lecture-media/surgery-445/1ejpTKaEGjbuzacqJtd5DNHG2dFGtaOd7-p54.jpg", "imageSha256": "101c799df305d2bc62d64febe3eacae604c70fa3dfd290573558eeeb74bcff29", "note": "The tradeoff supports the younger-patient choice, but the slide does not itself give age-based recommendations.",
      questions: [
        "surgery-midterm-q0814",
      ]},
    {"sourceId": "1ejpTKaEGjbuzacqJtd5DNHG2dFGtaOd7", "page": 54, "relation": "related", "quoteParts": ["No anticoagulation", "Durability"], "image": "lecture-media/surgery-445/1ejpTKaEGjbuzacqJtd5DNHG2dFGtaOd7-p54.jpg", "imageSha256": "101c799df305d2bc62d64febe3eacae604c70fa3dfd290573558eeeb74bcff29", "note": "Supports the anticoagulation/durability tradeoff; the slide does not specifically state hemophilia, pregnancy or an age cutoff.",
      questions: [
        "surgery-midterm-q0815", "surgery-midterm-q0816", "surgery-midterm-q0817",
      ]},
    {"sourceId": "1ejpTKaEGjbuzacqJtd5DNHG2dFGtaOd7", "page": 69, "relation": "direct", "quoteParts": ["Type A dissections", "Involving the ascending aorta"], "image": "lecture-media/surgery-445/1ejpTKaEGjbuzacqJtd5DNHG2dFGtaOd7-p69.jpg", "imageSha256": "4b539f453a7071063ec339097272e6d9d73fa617f2612732bb9418c60b543490",
      questions: [
        "batch-surgery-midterm-441-q54-s142", "surgery-midterm-q0818",
      ]},
    {"sourceId": "1ejpTKaEGjbuzacqJtd5DNHG2dFGtaOd7", "page": 72, "relation": "direct", "quoteParts": ["The pain is of very abrupt onset and radiates to the back and", "abdomen.", "Wide mediastinum in the chest x-ray.s"], "image": "lecture-media/surgery-445/1ejpTKaEGjbuzacqJtd5DNHG2dFGtaOd7-p72.jpg", "imageSha256": "5b5baf894a03a1be90445e87ce404352416f05fe731394fe26fad314da4a7798",
      questions: [
        "batch-surgery-midterm-430-q45-s646", "surgery-midterm-q0830",
      ]},
    {"sourceId": "1ejpTKaEGjbuzacqJtd5DNHG2dFGtaOd7", "page": 90, "relation": "direct", "quoteParts": ["Signs of low cardiac output: small pulse volume, low B.P.,", "tachycardia.", "congested neck veins"], "image": "lecture-media/surgery-445/1ejpTKaEGjbuzacqJtd5DNHG2dFGtaOd7-p90.jpg", "imageSha256": "4799fd3a65c217070fca5b5e49a0d938a00f9a6c750f5cb654fda09e7bfc6962", "note": "Current lecturer slide90 + preceding pericardial-effusion slide88 explain the tamponade pattern; the primary passage does not itself state muffled sounds.",
      questions: [
        "batch-surgery-final-430-q31-s468", "surgery-midterm-q0763",
      ]},
    {"sourceId": "1ejpTKaEGjbuzacqJtd5DNHG2dFGtaOd7", "page": 105, "relation": "related", "quoteParts": ["Coronary angiography"], "image": "lecture-media/surgery-445/1ejpTKaEGjbuzacqJtd5DNHG2dFGtaOd7-p105.jpg", "imageSha256": "18b05686108569999a65a16f3c020b19117f2301ba47d036bcbf31cc045e924f", "note": "Lists the preoperative test, but does not rank it above echocardiography in all cases.",
      questions: [
        "batch-surgery-midterm-430-q48-s649", "surgery-midterm-q0833",
      ]},
    {"sourceId": "1iglwxaUlY7SyK6siK5_f9zGxLqKoVIM9", "page": 6, "relation": "related", "quoteParts": ["Left main coronary supplies 75% (50% LAD, 25% LCX)"], "image": "lecture-media/surgery-mid/1iglwxaUlY7SyK6siK5_f9zGxLqKoVIM9-006.jpg", "imageSha256": "e797ecceeb59f98bd213dc06824958a0a26e1146dfeffa9fde70ba76530ee435", "note": "Current Team445/lecturer material checked but no sufficiently specific replacement found. Existing exact source retained; original Gift key unchanged.",
      questions: [
        "batch-surgery-midterm-430-q47-s648", "surgery-midterm-q0832",
      ]},
    {"sourceId": "1iglwxaUlY7SyK6siK5_f9zGxLqKoVIM9", "page": 17, "relation": "direct", "quoteParts": ["Unless there is contraindication to anticoagulation, mechanical valves are commonly used in younger age group"], "image": "lecture-media/surgery-mid/1iglwxaUlY7SyK6siK5_f9zGxLqKoVIM9-017.jpg", "imageSha256": "58f061dd3b0020ee0a5324c2a86783052d39b22a73c9238b79761b20f907d37e", "note": "Current Team445/lecturer material checked but no sufficiently specific replacement found. Existing exact source retained; original Gift key unchanged.",
      questions: [
        "batch-surgery-midterm-434-q24-s469", "surgery-midterm-q0755",
      ]},
    {"sourceId": "1iglwxaUlY7SyK6siK5_f9zGxLqKoVIM9", "page": 18, "relation": "direct", "quoteParts": ["Cardioplagia is a sluotion to arrest the heart and this solution has high Potassium concentrations"], "image": "lecture-media/surgery-mid/1iglwxaUlY7SyK6siK5_f9zGxLqKoVIM9-018.jpg", "imageSha256": "c4408b8aa7afdb42299bd390a0a16129b5b102174b8a338149c36ee9ae5b2b6d", "note": "Current Team445/lecturer material checked but no sufficiently specific replacement found. Existing exact source retained; original Gift key unchanged.",
      questions: [
        "surgery-midterm-q0812",
      ]},
    {"sourceId": "1iglwxaUlY7SyK6siK5_f9zGxLqKoVIM9", "page": 21, "relation": "direct", "quoteParts": ["Systemic disease anticipated to limit long-term survival"], "image": "lecture-media/surgery-mid/1iglwxaUlY7SyK6siK5_f9zGxLqKoVIM9-021.jpg", "imageSha256": "92c54f1c734f8dba23a141197b7bcf00d227a1732c9c0d9e041d2ad15cd07628", "note": "Current Team445/lecturer material checked but no sufficiently specific replacement found. Existing exact source retained; original Gift key unchanged.",
      questions: [
        "batch-surgery-midterm-441-q55-s143", "surgery-midterm-q0819",
      ]},
    {"sourceId": "1jrtZEstMZPB29d8nICFYq3CIHR3eFxzj", "page": 8, "relation": "direct", "quoteParts": ["Detect and remove precancerous polyps (colonoscopy)", "Adenoma–carcinoma sequence often develops over many years, providing an opportunity for screening and intervention."], "image": "lecture-media/surgery-445/1jrtZEstMZPB29d8nICFYq3CIHR3eFxzj-p08.jpg", "imageSha256": "dccc70310c868ca6223d3996732ed8e30d17e73f75b436723e9da0f00425f6db",
      questions: [
        "batch-surgery-final-433-q39-s357", "batch-surgery-midterm-430-q35-s636", "surgery-midterm-q0537",
        "surgery-midterm-q0559",
      ]},
    {"sourceId": "1jrtZEstMZPB29d8nICFYq3CIHR3eFxzj", "page": 10, "relation": "direct", "quoteParts": ["Average/moderate risk, asymptomatic Saudi adults aged 45–75: annual FIT"], "image": "lecture-media/surgery-445/1jrtZEstMZPB29d8nICFYq3CIHR3eFxzj-p10.jpg", "imageSha256": "ba8eb82808baf07ed2e99ec5bfb880fb87b964297df9b4e7cedd429d89328b0e",
      questions: [
        "batch-surgery-midterm-437-q22-s313", "surgery-midterm-q0520",
      ]},
    {"sourceId": "1jrtZEstMZPB29d8nICFYq3CIHR3eFxzj", "page": 16, "relation": "related", "quoteParts": ["Colonoscopy: full- colon inspection, biopsy and polypectomy; typically every 10 years for average risk after normal exam"], "image": "lecture-media/surgery-445/1jrtZEstMZPB29d8nICFYq3CIHR3eFxzj-p16.jpg", "imageSha256": "9ce2bf2b2d271fc76c19e21e4b363985929243c5de08130702ab9c031f5506fe", "note": "Direct for average-risk normal colonoscopy; a removed polyp requires its actual histology/size and examination quality before applying that interval.",
      questions: [
        "batch-surgery-final-430-q28-s465", "batch-surgery-final-433-q44-s362", "surgery-midterm-q0539",
        "surgery-midterm-q0555",
      ]},
    {"sourceId": "1jrtZEstMZPB29d8nICFYq3CIHR3eFxzj", "page": 17, "relation": "direct", "quoteParts": ["First-degree relative with CRC or advanced polyp before age 60: Colonoscopy at age 40 or 10 years earlier than diagnosis, repeat q5 years"], "image": "lecture-media/surgery-445/1jrtZEstMZPB29d8nICFYq3CIHR3eFxzj-p17.jpg", "imageSha256": "cb725360db7d21d9a71357791740a4c1b8f7e471170340b302e9a734d219696a",
      questions: [
        "surgery-midterm-q0517",
      ]},
    {"sourceId": "1jrtZEstMZPB29d8nICFYq3CIHR3eFxzj", "page": 17, "relation": "related", "quoteParts": ["Longstanding colonic IBD: colonoscopic surveillance often starting ~8 years after colonic disease onset"], "image": "lecture-media/surgery-445/1jrtZEstMZPB29d8nICFYq3CIHR3eFxzj-p17.jpg", "imageSha256": "cb725360db7d21d9a71357791740a4c1b8f7e471170340b302e9a734d219696a", "note": "Supports IBD surveillance but does not establish a fixed two-year interval for every patient.",
      questions: [
        "batch-surgery-midterm-437-q21-s312", "surgery-midterm-q0519",
      ]},
    {"sourceId": "1jrtZEstMZPB29d8nICFYq3CIHR3eFxzj", "page": 17, "relation": "related", "quoteParts": ["Lynch syndrome: gene- specific early surveillance and genetics assessment"], "image": "lecture-media/surgery-445/1jrtZEstMZPB29d8nICFYq3CIHR3eFxzj-p17.jpg", "imageSha256": "cb725360db7d21d9a71357791740a4c1b8f7e471170340b302e9a734d219696a", "note": "Teaches the hereditary syndrome and surveillance, but does not identify MSH2 or prove its molecular function.",
      questions: [
        "batch-surgery-final-433-q8-s326", "surgery-midterm-q0698",
      ]},
    {"sourceId": "1m0Ov1jwk6xZNUrK4clrl8GC1jQe9vwfj", "page": 2, "relation": "direct", "quoteParts": ["Before applying pressure socks or wrapping make sure to cheak peripheral pulses ( Check pedal pulses )and measure the ankle–brachial index; significant peripheral arterial disease makes compression unsafe"], "image": "lecture-media/surgery-mid/1m0Ov1jwk6xZNUrK4clrl8GC1jQe9vwfj-002.jpg", "imageSha256": "3deced3128a945fb2921fad548966d66e487a99e0da327958c7d4b83067ab8b6",
      questions: [
        "surgery-midterm-q0911",
      ]},
    {"sourceId": "1m0Ov1jwk6xZNUrK4clrl8GC1jQe9vwfj", "page": 2, "relation": "direct", "quoteParts": ["neuropathic pain it’s devolpe on pressure point, often painless because of sensory loss."], "image": "lecture-media/surgery-mid/1m0Ov1jwk6xZNUrK4clrl8GC1jQe9vwfj-002.jpg", "imageSha256": "3deced3128a945fb2921fad548966d66e487a99e0da327958c7d4b83067ab8b6",
      questions: [
        "surgery-midterm-444-gift-q35",
      ]},
    {"sourceId": "1m0Ov1jwk6xZNUrK4clrl8GC1jQe9vwfj", "page": 3, "relation": "direct", "quoteParts": ["Located at : Gaiter area circumferentially around lower leg approx. mid calf to below malleoi"], "image": "lecture-media/surgery-mid/1m0Ov1jwk6xZNUrK4clrl8GC1jQe9vwfj-003.jpg", "imageSha256": "f5d438ba89f21644ef92ab747d2164145cec1fa1876fd7ad78d822b480462ba1",
      questions: [
        "batch-surgery-midterm-442-q13-s59", "surgery-midterm-q0909", "surgery-midterm-q0913",
      ]},
    {"sourceId": "1m0Ov1jwk6xZNUrK4clrl8GC1jQe9vwfj", "page": 6, "relation": "related", "quoteParts": ["Primary means problem within superficial vein", "deep system is normal."], "image": "lecture-media/surgery-445/1m0Ov1jwk6xZNUrK4clrl8GC1jQe9vwfj-p06.jpg", "imageSha256": "b359ac96c16c4a8dbc6266a7ff8981e43087b2de6de8e1c48b9d93a0b45dc4a8", "note": "Deep obstruction changes the drainage plan; this source describes the primary/secondary distinction but does not prove a universal contraindication to all superficial interventions.",
      questions: [
        "surgery-midterm-q0912",
      ]},
    {"sourceId": "1m0Ov1jwk6xZNUrK4clrl8GC1jQe9vwfj", "page": 7, "relation": "related", "quoteParts": ["Ambulatory venous hypertension (> 70 mmHg)"], "image": "lecture-media/surgery-mid/1m0Ov1jwk6xZNUrK4clrl8GC1jQe9vwfj-007.jpg", "imageSha256": "46fb8ebf84b67c8b6c3178eac42503c71eb87378506475f840519ca3079c51e4", "note": "Ambulatory venous hypertension is documented in CVI; a dilated vein alone does not establish an exact pressure in this individual.",
      questions: [
        "batch-surgery-final-433-q40-s358", "surgery-midterm-q0932",
      ]},
    {"sourceId": "1m0Ov1jwk6xZNUrK4clrl8GC1jQe9vwfj", "page": 7, "relation": "related", "quoteParts": ["Positive Family History"], "image": "lecture-media/surgery-mid/1m0Ov1jwk6xZNUrK4clrl8GC1jQe9vwfj-007.jpg", "imageSha256": "46fb8ebf84b67c8b6c3178eac42503c71eb87378506475f840519ca3079c51e4",
      questions: [
        "batch-surgery-final-433-q46-s364", "batch-surgery-midterm-436-q57-s387", "surgery-midterm-q0930",
        "surgery-midterm-q0933",
      ]},
    {"sourceId": "1m0Ov1jwk6xZNUrK4clrl8GC1jQe9vwfj", "page": 7, "relation": "related", "quoteParts": ["Pregnancy & Hormones"], "image": "lecture-media/surgery-mid/1m0Ov1jwk6xZNUrK4clrl8GC1jQe9vwfj-007.jpg", "imageSha256": "46fb8ebf84b67c8b6c3178eac42503c71eb87378506475f840519ca3079c51e4",
      questions: [
        "batch-surgery-midterm-435-q39-s434", "surgery-midterm-q0931",
      ]},
    {"sourceId": "1m0Ov1jwk6xZNUrK4clrl8GC1jQe9vwfj", "page": 8, "relation": "direct", "quoteParts": ["Record the Ankle Brachial Index (ABI) normally its 1"], "image": "lecture-media/surgery-445/1m0Ov1jwk6xZNUrK4clrl8GC1jQe9vwfj-p08.jpg", "imageSha256": "6979750ff2f4439780b8df77d5a67e2dde1985bc58bcbe10cc9c4689a1abcce9",
      questions: [
        "batch-surgery-final-437-q24-s196", "batch-surgery-final-437-q87-s259", "batch-surgery-midterm-435-q42-s437",
        "batch-surgery-midterm-439-q65-s209", "surgery-midterm-q0869", "surgery-midterm-q0879",
        "surgery-midterm-q0882", "surgery-midterm-q0891",
      ]},
    {"sourceId": "1m0Ov1jwk6xZNUrK4clrl8GC1jQe9vwfj", "page": 9, "relation": "direct", "quoteParts": ["Duplex Scan", "Visualization of valve leaflet motions", "Study of deep, superficial and perforator veins for patency and competency"], "image": "lecture-media/surgery-mid/1m0Ov1jwk6xZNUrK4clrl8GC1jQe9vwfj-009.jpg", "imageSha256": "5341c6eb4cc3674ea7f65d81222aa5e51463d6a221b0aa97e0a088644b402cf0",
      questions: [
        "batch-surgery-midterm-430-q49-s650", "batch-surgery-midterm-438-q73-s287", "batch-surgery-midterm-439-q67-s211",
        "surgery-midterm-q0921", "surgery-midterm-q0923", "surgery-midterm-q0934",
      ]},
    {"sourceId": "1m0Ov1jwk6xZNUrK4clrl8GC1jQe9vwfj", "page": 9, "relation": "direct", "quoteParts": ["Reflux in deep veins > 1,000 ms Reflux in other veins > 500 ms"], "image": "lecture-media/surgery-mid/1m0Ov1jwk6xZNUrK4clrl8GC1jQe9vwfj-009.jpg", "imageSha256": "5341c6eb4cc3674ea7f65d81222aa5e51463d6a221b0aa97e0a088644b402cf0", "note": "Directly supports the deep-versus-superficial reflux thresholds in the explanation; several offered measurements may be abnormal, so it does not prove a unique original key.",
      questions: [
        "batch-surgery-midterm-439-q56-s200", "batch-surgery-midterm-441-q43-s131", "surgery-midterm-q0016",
        "surgery-midterm-q0918",
      ]},
    {"sourceId": "1m0Ov1jwk6xZNUrK4clrl8GC1jQe9vwfj", "page": 9, "relation": "related", "quoteParts": ["Study of deep, superficial and perforator veins for patency and competency"], "image": "lecture-media/surgery-mid/1m0Ov1jwk6xZNUrK4clrl8GC1jQe9vwfj-009.jpg", "imageSha256": "5341c6eb4cc3674ea7f65d81222aa5e51463d6a221b0aa97e0a088644b402cf0", "note": "Supports whole-system venous assessment before intervention. Compression and assessment address different parts of care, so ambiguous wording remains.",
      questions: [
        "batch-surgery-final-437-q31-s203", "batch-surgery-final-437-q89-s261", "batch-surgery-midterm-441-q45-s133",
        "surgery-midterm-q0916", "surgery-midterm-q0927", "surgery-midterm-q0929",
      ]},
    {"sourceId": "1m0Ov1jwk6xZNUrK4clrl8GC1jQe9vwfj", "page": 10, "relation": "related", "quoteParts": ["Treatment with compression stockings with 30 to 40 mm Hg tension", "Treating varicose veins after complete healin"], "image": "lecture-media/surgery-445/1m0Ov1jwk6xZNUrK4clrl8GC1jQe9vwfj-p10.jpg", "imageSha256": "78003aae2bc8b1de2ebd35e19c9baa29aa851e4ccee8ddcd5c218a11b8f1f4e1", "note": "The original post-DVT ulcer/insufficiency question lacks the mapping needed to justify GSV ablation; this passage supports compression and wound care rather than the recorded ablation key.",
      questions: [
        "batch-surgery-midterm-438-q76-s290", "batch-surgery-midterm-439-q57-s201", "surgery-midterm-q0919",
        "surgery-midterm-q0926",
      ]},
    {"sourceId": "1nMTBBPHVmTuG9bdZ78GuNzI53giCQAMU", "page": 3, "relation": "related", "quoteParts": ["In males carries the ilioinguinal nerve and spermatic cord contents (genital branch of the genitofemoral nerve, testicular artery and pampiniform plexus of veins)."], "image": "lecture-media/surgery-445/1nMTBBPHVmTuG9bdZ78GuNzI53giCQAMU-p03.jpg", "imageSha256": "82305d3e497f2a075eeb7d43ec3dd4493a91832ac4c4aee3581bbe19192447ce", "note": "Anatomical background only; this source does not define the complete sensory fields or motor/afferent limbs of the cremasteric reflex.",
      questions: [
        "surgery-midterm-q0346", "surgery-midterm-q0347", "surgery-midterm-q0348",
      ]},
    {"sourceId": "1nMTBBPHVmTuG9bdZ78GuNzI53giCQAMU", "page": 3, "relation": "related", "quoteParts": ["In males carries the ilioinguinal nerve and spermatic cord contents (genital branch of the genitofemoral nerve, testicular artery and pampiniform plexus of veins)."], "image": "lecture-media/surgery-445/1nMTBBPHVmTuG9bdZ78GuNzI53giCQAMU-p03.jpg", "imageSha256": "82305d3e497f2a075eeb7d43ec3dd4493a91832ac4c4aee3581bbe19192447ce", "note": "Lists the nerve within the operative region; does not establish relative incidence of postoperative nerve injury.",
      questions: [
        "batch-surgery-final-439-q55-s122", "surgery-midterm-q0377",
      ]},
    {"sourceId": "1nMTBBPHVmTuG9bdZ78GuNzI53giCQAMU", "page": 4, "relation": "direct", "quoteParts": ["Inferiorly: inguinal ligament"], "image": "lecture-media/surgery-445/1nMTBBPHVmTuG9bdZ78GuNzI53giCQAMU-p04.jpg", "imageSha256": "9044ea42c8fc85803e93a2f40d36521ee9220d8994b75a95159cff959d363a7c",
      questions: [
        "batch-surgery-midterm-443-q13-s13", "surgery-midterm-q0363",
      ]},
    {"sourceId": "1nMTBBPHVmTuG9bdZ78GuNzI53giCQAMU", "page": 4, "relation": "direct", "quoteParts": ["Medially: lateral border of the rectus abdominis muscle Laterally: inferior epigastric vessels Inferiorly: inguinal ligament", "Indirect inguinal hernia site Lateral to the inferior epigastric vessels Direct inguinal hernia site Medial to the inferior epigastric vessels"], "image": "lecture-media/surgery-445/1nMTBBPHVmTuG9bdZ78GuNzI53giCQAMU-p04.jpg", "imageSha256": "9044ea42c8fc85803e93a2f40d36521ee9220d8994b75a95159cff959d363a7c",
      questions: [
        "batch-surgery-final-439-q17-s84", "batch-surgery-final-439-q46-s113", "batch-surgery-midterm-433-q27-s508",
        "batch-surgery-midterm-434-q6-s451", "batch-surgery-midterm-443-q6-s6", "surgery-midterm-q0343",
        "surgery-midterm-q0344", "surgery-midterm-q0358", "surgery-midterm-q0368",
        "surgery-midterm-q0371", "surgery-midterm-q0374", "surgery-midterm-q0411",
        "surgery-midterm-q0413",
      ]},
    {"sourceId": "1nMTBBPHVmTuG9bdZ78GuNzI53giCQAMU", "page": 5, "relation": "related", "quoteParts": ["Femoral Ring Superior Opening of the Femoral Canal", "Anterior: Inguinal ligament Posterior:Pectineal ligament (Cooper's ligament) and pectineus muscle Medial: Lacunar ligament Lateral: Septum separating it from the femoral vein"], "image": "lecture-media/surgery-445/1nMTBBPHVmTuG9bdZ78GuNzI53giCQAMU-p05.jpg", "imageSha256": "6d4ee53fac84fd143bdc0f53c51ac671af1245e6e2167e90456e5234703c3368", "note": "Current445 supports the femoral-ring anatomy, but neither proves that widening is the patient's cause nor repairs the missing inferior landmark in the stem.",
      questions: [
        "batch-surgery-final-442-q27-s27", "surgery-midterm-q0365",
      ]},
    {"sourceId": "1nMTBBPHVmTuG9bdZ78GuNzI53giCQAMU", "page": 5, "relation": "related", "quoteParts": ["Femoral nerve is out of the sheath, not a content.", "Medial: Lacunar ligament Lateral: Septum separating it from the femoral vein"], "image": "lecture-media/surgery-445/1nMTBBPHVmTuG9bdZ78GuNzI53giCQAMU-p05.jpg", "imageSha256": "6d4ee53fac84fd143bdc0f53c51ac671af1245e6e2167e90456e5234703c3368", "note": "Supports anatomical relationships; it does not establish the original question image's letter labels or supply the absent correct option.",
      questions: [
        "batch-surgery-final-438-q36-s158", "batch-surgery-midterm-436-q60-s390", "surgery-midterm-q0382",
        "surgery-midterm-q0404",
      ]},
    {"sourceId": "1nMTBBPHVmTuG9bdZ78GuNzI53giCQAMU", "page": 7, "relation": "direct", "quoteParts": ["Patent processus vaginalis, associated with indirect inguinal hernia.", "Open umbilical ring in infants.", "Multiparity (Multiple pregnancies).", "Obesity."], "image": "lecture-media/surgery-445/1nMTBBPHVmTuG9bdZ78GuNzI53giCQAMU-p07.jpg", "imageSha256": "3e3dcdfbd57992c551ea2fbb0a65dd185869aabdc53fa9c627eeeeaf15621a07",
      questions: [
        "batch-surgery-final-437-q33-s205", "batch-surgery-final-437-q91-s263", "batch-surgery-final-438-q49-s171",
        "batch-surgery-midterm-435-q22-s417", "surgery-midterm-q0353", "surgery-midterm-q0383",
        "surgery-midterm-q0392", "surgery-midterm-q0398", "surgery-midterm-q0406",
      ]},
    {"sourceId": "1nMTBBPHVmTuG9bdZ78GuNzI53giCQAMU", "page": 8, "relation": "direct", "quoteParts": ["A viscus (caecum, sigmoid, bladder) forms part of the sac wall"], "image": "lecture-media/surgery-445/1nMTBBPHVmTuG9bdZ78GuNzI53giCQAMU-p08.jpg", "imageSha256": "12e2acf32106bf76f19295ee710b378c15e162c47474fbc4a2c0d8bf5b5ad098",
      questions: [
        "batch-surgery-final-441-q11-s55", "surgery-midterm-q0367",
      ]},
    {"sourceId": "1nMTBBPHVmTuG9bdZ78GuNzI53giCQAMU", "page": 9, "relation": "direct", "quoteParts": ["Most common of all forms in all age groups.", "Travels down the inguinal canal on the outer side of the spermatic cord.", "Its neck lies lateral to the inferior epigastric vessels."], "image": "lecture-media/surgery-445/1nMTBBPHVmTuG9bdZ78GuNzI53giCQAMU-p09.jpg", "imageSha256": "445035280e1b4b7e60f828796ddf30df103d7e66f77ed6f8dfbfbfcb7102f81f",
      questions: [
        "batch-surgery-midterm-443-q14-s14", "batch-surgery-midterm-443-q3-s3", "batch-surgery-midterm-443-q7-s7",
        "surgery-midterm-q0357", "surgery-midterm-q0359", "surgery-midterm-q0364",
      ]},
    {"sourceId": "1nMTBBPHVmTuG9bdZ78GuNzI53giCQAMU", "page": 9, "relation": "related", "quoteParts": ["Comes out forward via the posterior wall of the inguinal canal, at Hesselbach’s (i.e., inguinal) triangle, due to a defect or weakness of the fascia transversalis."], "image": "lecture-media/surgery-445/1nMTBBPHVmTuG9bdZ78GuNzI53giCQAMU-p09.jpg", "imageSha256": "445035280e1b4b7e60f828796ddf30df103d7e66f77ed6f8dfbfbfcb7102f81f", "note": "Describes direct-hernia anatomy; the abbreviated clinical stem does not establish the vessel relationship.",
      questions: [
        "batch-surgery-final-436-q31-s294", "surgery-midterm-q0402",
      ]},
    {"sourceId": "1nMTBBPHVmTuG9bdZ78GuNzI53giCQAMU", "page": 9, "relation": "related", "quoteParts": ["Most common of all forms in all age groups."], "image": "lecture-media/surgery-445/1nMTBBPHVmTuG9bdZ78GuNzI53giCQAMU-p09.jpg", "imageSha256": "445035280e1b4b7e60f828796ddf30df103d7e66f77ed6f8dfbfbfcb7102f81f", "note": "Supports commonness of indirect inguinal hernia but not diagnosis from occupation alone.",
      questions: [
        "batch-surgery-midterm-435-q50-s445", "surgery-midterm-q0410",
      ]},
    {"sourceId": "1nMTBBPHVmTuG9bdZ78GuNzI53giCQAMU", "page": 10, "relation": "direct", "quoteParts": ["Comes out through the femoral ring into the femoral canal.", "Very narrow neck.", "femoral hernias carry the highest risk of strangulation among common hernias"], "image": "lecture-media/surgery-445/1nMTBBPHVmTuG9bdZ78GuNzI53giCQAMU-p10.jpg", "imageSha256": "61767b0ffac5a861cc13283330b7e8e740a0efe4394b7c8aa87523e6fb0abe03",
      questions: [
        "batch-surgery-final-438-q22-s144", "batch-surgery-midterm-443-q11-s11", "batch-surgery-midterm-443-q12-s12",
        "batch-surgery-midterm-443-q2-s2", "surgery-midterm-q0345", "surgery-midterm-q0356",
        "surgery-midterm-q0361", "surgery-midterm-q0362", "surgery-midterm-q0380",
      ]},
    {"sourceId": "1nMTBBPHVmTuG9bdZ78GuNzI53giCQAMU", "page": 10, "relation": "direct", "quoteParts": ["if you can feel above the swelling at the top of the scrotum, it is a hydrocele confined to the scrotum; if it extends up into the groin/canal, it is an inguinal hernia"], "image": "lecture-media/surgery-445/1nMTBBPHVmTuG9bdZ78GuNzI53giCQAMU-p10.jpg", "imageSha256": "61767b0ffac5a861cc13283330b7e8e740a0efe4394b7c8aa87523e6fb0abe03",
      questions: [
        "batch-surgery-midterm-432-q38-s564", "surgery-midterm-q0409",
      ]},
    {"sourceId": "1nMTBBPHVmTuG9bdZ78GuNzI53giCQAMU", "page": 11, "relation": "related", "quoteParts": ["Umbilical hernia is seen in infants and children (through the umbilical ring)."], "image": "lecture-media/surgery-445/1nMTBBPHVmTuG9bdZ78GuNzI53giCQAMU-p11.jpg", "imageSha256": "952c63578fd03e87942e18e8a431b2892caceb15a3ba43907652e63973e88061", "note": "Current445 source establishes the infant defect, but not spontaneous closure or the observation/repair interval; preserve the existing clinical explanation and its ACS reference.",
      questions: [
        "batch-surgery-final-437-q27-s199", "batch-surgery-final-437-q82-s254", "batch-surgery-final-438-q9-s131",
        "batch-surgery-midterm-432-q29-s555", "batch-surgery-midterm-435-q32-s427", "surgery-midterm-q0379",
        "surgery-midterm-q0389", "surgery-midterm-q0397", "surgery-midterm-q0408",
        "surgery-midterm-q0418",
      ]},
    {"sourceId": "1nMTBBPHVmTuG9bdZ78GuNzI53giCQAMU", "page": 12, "relation": "direct", "quoteParts": ["Occurs in the space between the semilunar line and the lateral edge of the rectus muscle, below the arcuate line."], "image": "lecture-media/surgery-445/1nMTBBPHVmTuG9bdZ78GuNzI53giCQAMU-p12.jpg", "imageSha256": "b50860516e8db367949d39849dde83375ad60ea37a50ad5ad6e39d8abd35b94f",
      questions: [
        "batch-surgery-midterm-436-q61-s391", "surgery-midterm-q0405",
      ]},
    {"sourceId": "1nMTBBPHVmTuG9bdZ78GuNzI53giCQAMU", "page": 13, "relation": "direct", "quoteParts": ["Bowel in the sac with its lumen blocked; blood supply still intact.", "Sign: colicky pain, vomiting, distension, constipation"], "image": "lecture-media/surgery-445/1nMTBBPHVmTuG9bdZ78GuNzI53giCQAMU-p13.jpg", "imageSha256": "cd7158a07cf9845e84d67fa2b56f55bdb413a6d7ee08abec90f4b91d311d5b9d",
      questions: [
        "surgery-midterm-q0352",
      ]},
    {"sourceId": "1nMTBBPHVmTuG9bdZ78GuNzI53giCQAMU", "page": 13, "relation": "direct", "quoteParts": ["Contents can’t be returned (incarcerated); lumen and blood supply intact.", "Contents slip back into the abdomen — alone or with gentle pressure.", "Sign: cough impulse; painless or a dragging ache"], "image": "lecture-media/surgery-445/1nMTBBPHVmTuG9bdZ78GuNzI53giCQAMU-p13.jpg", "imageSha256": "cd7158a07cf9845e84d67fa2b56f55bdb413a6d7ee08abec90f4b91d311d5b9d",
      questions: [
        "batch-surgery-final-437-q25-s197", "batch-surgery-final-437-q30-s202", "batch-surgery-final-437-q73-s245",
        "batch-surgery-final-437-q76-s248", "batch-surgery-final-438-q34-s156", "batch-surgery-final-442-q28-s28",
        "surgery-midterm-q0351", "surgery-midterm-q0366", "surgery-midterm-q0381",
        "surgery-midterm-q0388", "surgery-midterm-q0391", "surgery-midterm-q0395",
        "surgery-midterm-q0396",
      ]},
    {"sourceId": "1nMTBBPHVmTuG9bdZ78GuNzI53giCQAMU", "page": 13, "relation": "related", "quoteParts": ["Contents slip back into the abdomen — alone or with gentle pressure."], "image": "lecture-media/surgery-445/1nMTBBPHVmTuG9bdZ78GuNzI53giCQAMU-p13.jpg", "imageSha256": "cd7158a07cf9845e84d67fa2b56f55bdb413a6d7ee08abec90f4b91d311d5b9d", "note": "Supports reducibility only; absent location and the alternative of a communicating hydrocele remain genuine limitations.",
      questions: [
        "batch-surgery-midterm-435-q23-s418", "surgery-midterm-q0407",
      ]},
    {"sourceId": "1nMTBBPHVmTuG9bdZ78GuNzI53giCQAMU", "page": 13, "relation": "related", "quoteParts": ["Sign: cough impulse; painless or a dragging ache"], "image": "lecture-media/surgery-445/1nMTBBPHVmTuG9bdZ78GuNzI53giCQAMU-p13.jpg", "imageSha256": "cd7158a07cf9845e84d67fa2b56f55bdb413a6d7ee08abec90f4b91d311d5b9d", "note": "Supports the clinical hernia pattern, not a universal no-imaging rule in recurrent groin hernia.",
      questions: [
        "surgery-midterm-q0349",
      ]},
    {"sourceId": "1nMTBBPHVmTuG9bdZ78GuNzI53giCQAMU", "page": 15, "relation": "direct", "quoteParts": ["2nd Step: Venous outflow blocked Low-pressure veins and lymphatics fail", "4th Step: Arterial inflow stops Ischaemia: pain becomes constant and severe", "5th Step: Gangrene & perforation Peritonitis and sepsis if untreated"], "image": "lecture-media/surgery-445/1nMTBBPHVmTuG9bdZ78GuNzI53giCQAMU-p15.jpg", "imageSha256": "014107bd26215d85fea88ac314ea5499d7c22cb876e0bebcc24db58e3f5ec4b4",
      questions: [
        "batch-surgery-final-439-q53-s120", "batch-surgery-midterm-431-q9-s579", "surgery-midterm-q0354",
        "surgery-midterm-q0355", "surgery-midterm-q0376", "surgery-midterm-q0419",
      ]},
    {"sourceId": "1s9jnfIAgH-XosFWleSM5hfLCSGtZGFdD", "page": 11, "relation": "direct", "quoteParts": ["Long history of halitosis and recurrent sore throats"], "image": "lecture-media/surgery-mid/1s9jnfIAgH-XosFWleSM5hfLCSGtZGFdD-011.jpg", "imageSha256": "fe7a21c7b7ee81bb3c0dbac0988c0df7ff2ccd493048ba14cc16e17e9a8e0aa6", "note": "Current Team445/lecturer material checked but no sufficiently specific replacement found. Existing exact source retained; original Gift key unchanged.",
      questions: [
        "batch-surgery-midterm-430-q21-s622", "batch-surgery-midterm-438-q33-s247", "surgery-midterm-q0792",
        "surgery-midterm-q0809",
      ]},
    {"sourceId": "1s9jnfIAgH-XosFWleSM5hfLCSGtZGFdD", "page": 11, "relation": "related", "quoteParts": ["Long history of halitosis and recurrent sore throats"], "image": "lecture-media/surgery-mid/1s9jnfIAgH-XosFWleSM5hfLCSGtZGFdD-011.jpg", "imageSha256": "fe7a21c7b7ee81bb3c0dbac0988c0df7ff2ccd493048ba14cc16e17e9a8e0aa6", "note": "Current Team445/lecturer material checked but no sufficiently specific replacement found. Existing exact source retained; original Gift key unchanged. The passage does not establish which symptom appears first.",
      questions: [
        "batch-surgery-midterm-433-q26-s507", "surgery-midterm-q0803",
      ]},
    {"sourceId": "1tAVkvKg45UJdDZY1EowMYe8kOL3MsTcQ", "page": 3, "relation": "direct", "quoteParts": ["hemolysis increases bilirubin production and typically produces predominantly unconjugated hyperbilirubinemia without bilirubinuria", "Viral hepatitis, medication-related injury, alcohol-related disease, and advanced chronic liver disease provide relevant clinical contexts"], "image": "lecture-media/surgery-445/1tAVkvKg45UJdDZY1EowMYe8kOL3MsTcQ-p03.jpg", "imageSha256": "e2cc8f5f41f00ac62abbcdd9b625e13226d13d56e22ac8736c779b40940fd08d",
      questions: [
        "batch-surgery-final-438-q13-s135", "surgery-midterm-q0610", "surgery-midterm-q0612",
      ]},
    {"sourceId": "1tAVkvKg45UJdDZY1EowMYe8kOL3MsTcQ", "page": 3, "relation": "related", "quoteParts": ["External compression from cancer, cysts, gallstones"], "image": "lecture-media/surgery-445/1tAVkvKg45UJdDZY1EowMYe8kOL3MsTcQ-p03.jpg", "imageSha256": "e2cc8f5f41f00ac62abbcdd9b625e13226d13d56e22ac8736c779b40940fd08d", "note": "Current445 supports external compression as a mechanism of biliary obstruction, but does not name Mirizzi or prove its exact cystic-duct/common-hepatic-duct anatomy.",
      questions: [
        "batch-surgery-final-438-q18-s140", "batch-surgery-final-439-q16-s83", "surgery-midterm-q0608",
        "surgery-midterm-q0613",
      ]},
    {"sourceId": "1tAVkvKg45UJdDZY1EowMYe8kOL3MsTcQ", "page": 3, "relation": "related", "quoteParts": ["hepatic causes do not follow a single biochemical pattern", "extrahepatic obstruction impairs excretion of conjugated bilirubin"], "image": "lecture-media/surgery-445/1tAVkvKg45UJdDZY1EowMYe8kOL3MsTcQ-p03.jpg", "imageSha256": "e2cc8f5f41f00ac62abbcdd9b625e13226d13d56e22ac8736c779b40940fd08d", "note": "Current445 supports multiple mechanisms of hyperbilirubinemia but not the approximate50µmol/L clinical visibility threshold.",
      questions: [
        "batch-surgery-final-438-q44-s166", "batch-surgery-final-439-q50-s117", "surgery-midterm-q0609",
        "surgery-midterm-q0615",
      ]},
    {"sourceId": "1tAVkvKg45UJdDZY1EowMYe8kOL3MsTcQ", "page": 5, "relation": "related", "quoteParts": ["it strongly points toward an obstructing biliary or pancreatic malignancy (such as cancer of the head of the pancreas, ampullary carcinoma, or cholangiocarcinoma)."], "image": "lecture-media/surgery-445/1tAVkvKg45UJdDZY1EowMYe8kOL3MsTcQ-p05.jpg", "imageSha256": "4daa785dd76ab88cce01143d1785f0607a30400c7f8ed954e91ca85d2241f849", "note": "Names both plausible cancers; no unique site can be inferred from the symptoms alone.",
      questions: [
        "batch-surgery-midterm-432-q13-s539", "surgery-midterm-q0621",
      ]},
    {"sourceId": "1wy1InsCbMaZszyYl24MBRP-ugjafy7sU", "page": 6, "relation": "related", "quoteParts": ["Venous stasis: Intra- and postoperative immobility."], "image": "lecture-media/surgery-445/1wy1InsCbMaZszyYl24MBRP-ugjafy7sU-p06.jpg", "imageSha256": "b7996edcdaf8e587bb4f4749cb50b772a937bda05578809c777da3cbe98717cb", "note": "The slide identifies postoperative immobility as a risk factor for venous thromboembolism. The symptoms in the question raise suspicion for pulmonary embolism.",
      questions: [
        "batch-surgery-final-434-q15-s312", "surgery-midterm-q0464",
      ]},
    {"sourceId": "1yUNyCsbbsWsDkNTxCHXORfTkchMYbMbu", "page": 10, "relation": "related", "quoteParts": ["Nutrition anemia/hypoxemia"], "image": "lecture-media/surgery-mid/1yUNyCsbbsWsDkNTxCHXORfTkchMYbMbu-010.jpg", "imageSha256": "93860cd2a4c03cc5b1d7343a040701351c32a2057625922709febe51d63c84bc", "note": "The lecture connects nutritional status to wound healing. It does not establish a benefit of vitamins in a well-nourished patient.",
      questions: [
        "batch-surgery-final-438-q21-s143", "surgery-midterm-q0245",
      ]},
    {"sourceId": "1yUNyCsbbsWsDkNTxCHXORfTkchMYbMbu", "page": 11, "relation": "related", "quoteParts": ["Anatomic location and depth", "tissue loss; wound-edge Viability"], "image": "lecture-media/surgery-445/1yUNyCsbbsWsDkNTxCHXORfTkchMYbMbu-p11.jpg", "imageSha256": "73cc6a6beebf2727b28ebbdf94e3489e6e49969255cc3a9ee60cc989d81ccf0a", "note": "The wound details needed to choose treatment are missing from the original question.",
      questions: [
        "surgery-midterm-q0241",
      ]},
  ];

  const explanations = {
    "surgery-midterm-q0477": {"explanation": "If “prothrombin 2.3” means INR, bilirubin above 50 µmol/L, albumin 32 g/L, no ascites and grade I–II encephalopathy give 3 + 2 + 2 + 1 + 2 = 10 using the standard cutoffs. The Team 445 table gives 11 because it assigns 3 points above INR 2.2. Grade III–IV encephalopathy adds one point to either total.", "references": [{"title": "University of Washington: Child-Turcotte-Pugh criteria", "url": "https://www.hepatitisc.uw.edu/page/clinical-calculators/ctp"}, {"title": "NIH: Child-Pugh classification table", "url": "https://clinicalinfo.hiv.gov/en/guidelines/hiv-clinical-guidelines-adult-and-adolescent-arv/drug-characteristics-tables-renal-hepatic-insufficiency-full?view=full"}]},
    "batch-surgery-midterm-433-q36-s517": {"explanation": "If “prothrombin 2.3” means INR, bilirubin above 50 µmol/L, albumin 32 g/L, no ascites and grade I–II encephalopathy give 3 + 2 + 2 + 1 + 2 = 10 using the standard cutoffs. The Team 445 table gives 11 because it assigns 3 points above INR 2.2. Grade III–IV encephalopathy adds one point to either total.", "references": [{"title": "University of Washington: Child-Turcotte-Pugh criteria", "url": "https://www.hepatitisc.uw.edu/page/clinical-calculators/ctp"}, {"title": "NIH: Child-Pugh classification table", "url": "https://clinicalinfo.hiv.gov/en/guidelines/hiv-clinical-guidelines-adult-and-adolescent-arv/drug-characteristics-tables-renal-hepatic-insufficiency-full?view=full"}]},
  };

  const evidenceByQuestion = new Map();
  for (const { questions, ...passage } of references) {
    const source = sources[passage.sourceId];
    const { page, quoteParts, relation } = passage;
    const url = source.unit === "page" ? `${source.url}#page=${page}` : source.url;
    const evidence = { ...source, ...passage, url, quote: quoteParts[0] };
    const excerpt = {
      ...evidence,
      lectureTitle: source.title,
      pdfPage: page,
      sourceSection: source.cohortLabel,
      supportRole: relation
    };
    for (const id of questions) evidenceByQuestion.set(id, { evidence, excerpt });
  }

  window.GIFT445_UPDATE_SURGERY_REFERENCES = bank => bank.map(question => {
    if (question.subjectId !== "surgery" || question.surgeryPracticeAssessment !== "Midterm") return question;
    const matching = evidenceByQuestion.get(question.id);
    if (!matching) return question;
    if (question.midterm444Review) {
      const review = question.midterm444Review;
      // Keep a separate direct passage when the existing review explains more than one required point.
      const supporting = review.evidence.length > 1 || matching.excerpt.supportRole === "related"
        ? review.evidence.filter(passage => passage.supportRole === "direct" &&
          (passage.sourceId !== matching.excerpt.sourceId || passage.pdfPage !== matching.excerpt.pdfPage))
        : [];
      return { ...question, midterm444Review: { ...review, evidence: [matching.excerpt, ...supporting] } };
    }
    if (question.surgeryReview) {
      const review = question.surgeryReview;
      const clarification = explanations[question.id];
      const previous = review.evidence;
      const { evidence } = matching;
      const references = clarification?.references || review.references || [];
      const updated = { ...review, ...clarification, evidence };
      // Retain stronger support when the current cohort's passage covers only part of the reasoning.
      if (evidence.relation === "related" && previous?.url && ["teaching", "direct"].includes(previous.relation)
        && previous.url !== evidence.url && !references.some(link => link.url === previous.url)) {
        const title = `${previous.title} · ${previous.unit === "slide" ? "Slide" : "PDF page"} ${previous.page}`;
        return { ...question, surgeryReview: { ...updated, references: [...references, { title, url: previous.url }] } };
      }
      return { ...question, surgeryReview: updated };
    }
    return question;
  });
})();
