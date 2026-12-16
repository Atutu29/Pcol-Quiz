/* PHARM 126 — exam blueprint data.
   Add another mock exam by appending another object to EXAM_BANK.
   Required exam fields: id, title, description, timeLimitMinutes, sections.
   MCQ item shape: { id, q, hint, options: [{ text }], answer, why }
   Matching set shape: { id, title, choices: [{ id, text }], items: [{ id, prompt, hint, answer, why }] }
   For MCQ, `answer` is the zero-based option index.
   For matching, `answer` is the choice id (e.g. "C").
   `hint` and `why` are hidden during the exam and shown only in review. */
window.EXAM_BANK = [
  {
    id: "pharm126-final",
    title: "PHARM 126 — Final Mock Exam",
    description: "60 items covering the three long-exam coverages: Autacoids, Pain & Anti-Cancer; Cardiovascular & Blood; Respiratory, GI & Endocrine. 60-minute timer.",
    timeLimitMinutes: 60,
    sections: [
      {
        id: "mcq",
        title: "Part I — Multiple Choice",
        type: "mcq",
        instructions: "Choose the best answer. You can change your answers before you submit.",
        items: [
          {
            id: "mcq-01",
            q: "During the Lewis triple response, which component represents localized edema/swelling?",
            hint: "The triple response is redness, flare, and wheal.",
            options: [
              { text: "Redness" },
              { text: "Flare" },
              { text: "Wheal" },
              { text: "Leukotriene surge" }
            ],
            answer: 2,
            why: "Wheal formation is the edema/swelling component. Flare is the spreading redness, and redness is the initial vasodilation."
          },
          {
            id: "mcq-02",
            q: "According to the exam key, how are H2-receptor blockers taken for acid suppression?",
            hint: "Think once-daily bedtime dosing with an 8-week limit.",
            options: [
              { text: "Once daily at bedtime for up to 8 weeks" },
              { text: "Three times daily for 6 months" },
              { text: "Every 4 hours indefinitely" },
              { text: "Once weekly for 1 year" }
            ],
            answer: 0,
            why: "H2 blockers are taken once daily at bedtime for up to 8 weeks."
          },
          {
            id: "mcq-03",
            q: "Serotonin is synthesized from which amino acid?",
            hint: "It starts with 'trypto-'.",
            options: [
              { text: "Tyrosine" },
              { text: "Tryptophan" },
              { text: "Histidine" },
              { text: "Glutamate" }
            ],
            answer: 1,
            why: "Serotonin is derived from tryptophan."
          },
          {
            id: "mcq-04",
            q: "Which drug increases lower esophageal sphincter tone in people with GERD?",
            hint: "Prokinetic agent associated with GERD.",
            options: [
              { text: "Alosetron" },
              { text: "Tegaserod" },
              { text: "Ondansetron" },
              { text: "Cisapride" }
            ],
            answer: 3,
            why: "Cisapride increases muscle tone in the esophageal sphincter in people with GERD."
          },
          {
            id: "mcq-05",
            q: "Which agent is used for short-term treatment of irritable bowel syndrome?",
            hint: "5-HT4 partial agonist used short-term for IBS.",
            options: [
              { text: "Alosetron" },
              { text: "Cisapride" },
              { text: "Tegaserod" },
              { text: "Loperamide" }
            ],
            answer: 2,
            why: "Tegaserod is a 5-HT4 partial agonist used for short-term treatment of IBS."
          },
          {
            id: "mcq-06",
            q: "Which 5-HT3 receptor antagonist is used for diarrhea-predominant IBS?",
            hint: "Look for the 5-HT3 antagonist.",
            options: [
              { text: "Alosetron" },
              { text: "Tegaserod" },
              { text: "Ondansetron" },
              { text: "Aprepitant" }
            ],
            answer: 0,
            why: "Alosetron is a 5-HT3 receptor antagonist used for diarrhea-predominant IBS."
          },
          {
            id: "mcq-07",
            q: "Which receptor profile matches methysergide?",
            hint: "Ergot derivative with mixed serotonergic activity: 5-HT1B/1D agonist plus 5-HT2 antagonist.",
            options: [
              { text: "5-HT2A partial agonist" },
              { text: "5-HT1B/1D agonist and 5-HT2 antagonist" },
              { text: "5-HT3 antagonist" },
              { text: "Dopamine D2 agonist" }
            ],
            answer: 1,
            why: "Methysergide is a 5-HT1B/1D receptor agonist and a 5-HT2 antagonist. LSD is a 5-HT2A partial agonist."
          },
          {
            id: "mcq-08",
            q: "Which set of findings describes salicylism?",
            hint: "Too much salicylate: ringing in the ears plus GI and neurologic effects.",
            options: [
              { text: "Gynecomastia, galactorrhea, and sexual dysfunction" },
              { text: "Black stool, bad taste, and tongue discoloration" },
              { text: "Cushingoid features and hyperglycemia" },
              { text: "Tinnitus, nausea, vomiting, hyperthermia, confusion, and convulsions" }
            ],
            answer: 3,
            why: "Salicylism presents with tinnitus, nausea, vomiting, hyperthermia, confusion, and convulsions."
          },
          {
            id: "mcq-09",
            q: "Which NSAID is used to close a patent ductus arteriosus?",
            hint: "Acetic acid NSAID used to close PDA.",
            options: [
              { text: "Misoprostol" },
              { text: "Alprostadil" },
              { text: "Indomethacin" },
              { text: "Ketorolac" }
            ],
            answer: 2,
            why: "Indomethacin is the NSAID used to close a PDA; prostaglandins keep the ductus open."
          },
          {
            id: "mcq-10",
            q: "Which opioid is approximately 80–100 times more potent than morphine?",
            hint: "Transdermal patch; rapid onset and very short half-life.",
            options: [
              { text: "Fentanyl" },
              { text: "Codeine" },
              { text: "Meperidine" },
              { text: "Morphine" }
            ],
            answer: 0,
            why: "Fentanyl is about 80–100 times more potent than morphine."
          },
          {
            id: "mcq-11",
            q: "Which COX-2 inhibitor was withdrawn worldwide in 2004 because of myocardial infarction and stroke risk?",
            hint: "COX-2 selective agent withdrawn in 2004.",
            options: [
              { text: "Celecoxib" },
              { text: "Sulindac" },
              { text: "Mesalamine" },
              { text: "Rofecoxib" }
            ],
            answer: 3,
            why: "Rofecoxib was withdrawn worldwide in 2004 because it increased MI and stroke risk; it does not inhibit platelet aggregation."
          },
          {
            id: "mcq-12",
            q: "Which anticancer drug blocks folate reduction by inhibiting dihydrofolate reductase (DHFR)?",
            hint: "Folate antagonist; DHFR inhibitor.",
            options: [
              { text: "5-Fluorouracil" },
              { text: "Methotrexate" },
              { text: "Cisplatin" },
              { text: "Paclitaxel" }
            ],
            answer: 1,
            why: "Methotrexate inhibits DHFR, blocking folate reduction; it is an antimetabolite."
          },
          {
            id: "mcq-13",
            q: "Which drug binds to DNA and inhibits topoisomerase II?",
            hint: "Anthracycline-like drug; topoisomerase II inhibitor.",
            options: [
              { text: "Irinotecan" },
              { text: "Methotrexate" },
              { text: "Mitoxantrone" },
              { text: "Vincristine" }
            ],
            answer: 2,
            why: "Mitoxantrone binds DNA and inhibits topoisomerase II."
          },
          {
            id: "mcq-14",
            q: "Which taxane is used for ovarian cancer?",
            hint: "Taxane; ovarian cancer.",
            options: [
              { text: "Paclitaxel" },
              { text: "Vinblastine" },
              { text: "Tamoxifen" },
              { text: "Methotrexate" }
            ],
            answer: 0,
            why: "Paclitaxel is a taxane used for ovarian cancer."
          },
          {
            id: "mcq-15",
            q: "Which anticancer drug is associated with hemorrhagic cystitis?",
            hint: "Bladder toxicity; 'cyclo-phosphamide → cystitis'.",
            options: [
              { text: "Cisplatin" },
              { text: "Methotrexate" },
              { text: "Vinblastine" },
              { text: "Cyclophosphamide" }
            ],
            answer: 3,
            why: "Cyclophosphamide causes hemorrhagic cystitis; cisplatin is nephrotoxic, methotrexate is hepatotoxic, and vinca alkaloids cause neurotoxicity."
          },
          {
            id: "mcq-16",
            q: "Which ACE inhibitor is not a prodrug?",
            hint: "It is active as given; the others need activation.",
            options: [
              { text: "Enalapril" },
              { text: "Captopril" },
              { text: "Ramipril" },
              { text: "Quinapril" }
            ],
            answer: 1,
            why: "Captopril is an active ACE inhibitor; enalapril, ramipril, and quinapril are prodrugs."
          },
          {
            id: "mcq-17",
            q: "Which drug is the drug of choice for acute supraventricular tachycardia when given IV?",
            hint: "Very short-acting; given as a rapid IV bolus.",
            options: [
              { text: "Amiodarone" },
              { text: "Atenolol" },
              { text: "Magnesium sulfate" },
              { text: "Adenosine" }
            ],
            answer: 3,
            why: "Adenosine is the DOC for acute SVT when given IV."
          },
          {
            id: "mcq-18",
            q: "Which medication reduces mortality in patients with left ventricular systolic dysfunction and heart failure after acute MI?",
            hint: "Selective aldosterone antagonist.",
            options: [
              { text: "Eplerenone" },
              { text: "Milrinone" },
              { text: "Digoxin" },
              { text: "Dobutamine" }
            ],
            answer: 0,
            why: "Eplerenone reduces mortality in LV systolic dysfunction and HF after acute MI."
          },
          {
            id: "mcq-19",
            q: "Which antiarrhythmic class is used for refractory (recurrent) ventricular arrhythmias but is contraindicated in patients who had a myocardial infarction?",
            hint: "Class 1C sodium channel blockers.",
            options: [
              { text: "Class Ib" },
              { text: "Class Ia" },
              { text: "Class Ic" },
              { text: "Class III" }
            ],
            answer: 2,
            why: "Class 1C sodium channel blockers are used for refractory ventricular arrhythmias but are contraindicated in patients with prior MI."
          },
          {
            id: "mcq-20",
            q: "Which order correctly ranks sodium channel blockade?",
            hint: "C is strongest; B is weakest.",
            options: [
              { text: "Class 1A > 1B > 1C" },
              { text: "Class 1C > 1A > 1B" },
              { text: "Class 1B > 1C > 1A" },
              { text: "Class 1C > 1B > 1A" }
            ],
            answer: 1,
            why: "Sodium channel blockade follows Class 1C > 1A > 1B."
          },
          {
            id: "mcq-21",
            q: "Which agent is used for digitalis-toxic ventricular tachyarrhythmia?",
            hint: "Electrolyte also used for torsades.",
            options: [
              { text: "Adenosine" },
              { text: "Lidocaine" },
              { text: "Dofetilide" },
              { text: "Magnesium sulfate" }
            ],
            answer: 3,
            why: "Magnesium sulfate is used for digitalis-toxic ventricular tachyarrhythmia."
          },
          {
            id: "mcq-22",
            q: "What is the therapeutic serum concentration of digoxin?",
            hint: "Sub-ng/mL range.",
            options: [
              { text: "0.5–1 ng/mL" },
              { text: "5–15 ng/mL" },
              { text: "0.1–0.2 ng/mL" },
              { text: "10–20 ng/mL" }
            ],
            answer: 0,
            why: "The therapeutic digoxin level is 0.5–1 ng/mL; 5–15 mcg/mL is the methylxanthine range."
          },
          {
            id: "mcq-23",
            q: "Which antiarrhythmic is first-line in patients with atrial fibrillation and heart failure or CAD?",
            hint: "Class III antiarrhythmic; not sotalol.",
            options: [
              { text: "Propafenone" },
              { text: "Verapamil" },
              { text: "Dofetilide" },
              { text: "Mexiletine" }
            ],
            answer: 2,
            why: "Dofetilide is the first-line antiarrhythmic for AF with HF or CAD per the answer key."
          },
          {
            id: "mcq-24",
            q: "What are the components of fibrin glue?",
            hint: "Fibrinogen, thrombin, and calcium.",
            options: [
              { text: "Fibrinogen + heparin + platelet factor" },
              { text: "Fibrinogen + thrombin + calcium" },
              { text: "Thrombin + factor VIII + calcium" },
              { text: "Collagen + epinephrine + thrombin" }
            ],
            answer: 1,
            why: "Fibrin glue contains fibrinogen, thrombin, and calcium."
          },
          {
            id: "mcq-25",
            q: "Which agent is identified as a styptic?",
            hint: "Mineral oxide used topically to stop bleeding.",
            options: [
              { text: "Tranexamic acid" },
              { text: "Eptacog beta" },
              { text: "Fibrin glue" },
              { text: "Titanium dioxide" }
            ],
            answer: 3,
            why: "Titanium dioxide is listed as a styptic."
          },
          {
            id: "mcq-26",
            q: "Which factor product is produced in genetically engineered rabbit milk?",
            hint: "Beta, from rabbit milk.",
            options: [
              { text: "Eptacog beta" },
              { text: "Eptacog alfa" },
              { text: "Tranexamic acid" },
              { text: "Desmopressin" }
            ],
            answer: 0,
            why: "Eptacog beta is produced in genetically engineered rabbit milk."
          },
          {
            id: "mcq-27",
            q: "Which antifibrinolytic is about 10 times more potent than EACA?",
            hint: "10× EACA.",
            options: [
              { text: "Desmopressin" },
              { text: "Fibrin glue" },
              { text: "Tranexamic acid" },
              { text: "Eptacog alfa" }
            ],
            answer: 2,
            why: "Tranexamic acid is about 10 times more potent than EACA."
          },
          {
            id: "mcq-28",
            q: "Why is heparin never administered intramuscularly?",
            hint: "Local bleeding risk.",
            options: [
              { text: "It causes severe hypertension" },
              { text: "It can cause hematoma" },
              { text: "It is inactivated by muscle" },
              { text: "It causes hemolysis" }
            ],
            answer: 1,
            why: "IM heparin can cause hematoma; heparin is given IV or subcutaneously."
          },
          {
            id: "mcq-29",
            q: "Which vasodilator acts by activating dopamine receptors?",
            hint: "Dopamine receptor 'fen-' drug.",
            options: [
              { text: "Diazoxide" },
              { text: "Sodium nitroprusside" },
              { text: "Diltiazem" },
              { text: "Fenoldopam" }
            ],
            answer: 3,
            why: "Fenoldopam activates dopamine receptors; diazoxide opens K+ channels, nitroprusside releases NO, and diltiazem/verapamil reduce Ca2+ influx."
          },
          {
            id: "mcq-30",
            q: "Which is the earliest/most sensitive test for iron deficiency anemia?",
            hint: "Earliest iron store test.",
            options: [
              { text: "Serum ferritin" },
              { text: "Hemoglobin" },
              { text: "Serum iron" },
              { text: "MCV" }
            ],
            answer: 0,
            why: "Serum ferritin is the earliest and most sensitive test for iron deficiency."
          },
          {
            id: "mcq-31",
            q: "What is the therapeutic range of methylxanthines?",
            hint: "Low-microgram range.",
            options: [
              { text: "0.5–1 mcg/mL" },
              { text: "5–15 mcg/mL" },
              { text: "15–30 mcg/mL" },
              { text: "50–100 mcg/mL" }
            ],
            answer: 1,
            why: "Methylxanthine therapeutic range is 5–15 mcg/mL; 0.5–1 ng/mL is digoxin."
          },
          {
            id: "mcq-32",
            q: "What is first-line therapy for moderate-to-severe asthma?",
            hint: "Inhaled anti-inflammatory controller.",
            options: [
              { text: "Oral theophylline" },
              { text: "Short-acting beta-2 agonist alone" },
              { text: "Omalizumab" },
              { text: "Inhaled glucocorticosteroids" }
            ],
            answer: 3,
            why: "Inhaled glucocorticosteroids are first-line for moderate-to-severe asthma."
          },
          {
            id: "mcq-33",
            q: "Which drug prevents IgE binding to mast cells, preventing degranulation?",
            hint: "Anti-IgE monoclonal antibody.",
            options: [
              { text: "Nedocromil sodium" },
              { text: "Montelukast" },
              { text: "Omalizumab" },
              { text: "Theophylline" }
            ],
            answer: 2,
            why: "Omalizumab binds IgE and prevents it from binding to mast cells, preventing degranulation."
          },
          {
            id: "mcq-34",
            q: "What is the foundation of therapy for COPD?",
            hint: "Bronchodilator combination.",
            options: [
              { text: "Anticholinergic agents + beta-2 adrenergic agonists" },
              { text: "Inhaled corticosteroids alone" },
              { text: "Oral corticosteroids + theophylline" },
              { text: "Omalizumab + montelukast" }
            ],
            answer: 0,
            why: "The foundation of COPD therapy is anticholinergic agents plus beta-2 adrenergic agonists."
          },
          {
            id: "mcq-35",
            q: "What route is used for status asthmaticus according to the key?",
            hint: "The key says 'IV'.",
            options: [
              { text: "Oral" },
              { text: "IV" },
              { text: "Inhaled only" },
              { text: "Sublingual" }
            ],
            answer: 1,
            why: "Status asthmaticus is treated with IV therapy (e.g., IV glucocorticosteroids)."
          },
          {
            id: "mcq-36",
            q: "Which drug binds the H+/K+-ATPase enzyme system and suppresses gastric acid secretion?",
            hint: "Proton pump inhibitor.",
            options: [
              { text: "Cimetidine" },
              { text: "Sucralfate" },
              { text: "Bismuth" },
              { text: "Omeprazole" }
            ],
            answer: 3,
            why: "Omeprazole binds the H+/K+-ATPase system and suppresses gastric acid secretion."
          },
          {
            id: "mcq-37",
            q: "Prolonged proton pump inhibitor therapy can cause subnormal levels of which vitamin?",
            hint: "B12 deficiency with long-term PPI.",
            options: [
              { text: "Vitamin C" },
              { text: "Vitamin K" },
              { text: "Vitamin B12" },
              { text: "Folate" }
            ],
            answer: 2,
            why: "Long-term PPI therapy can cause subnormal vitamin B12 levels."
          },
          {
            id: "mcq-38",
            q: "Which is a prokinetic agent?",
            hint: "Dopamine antagonist prokinetic.",
            options: [
              { text: "Domperidone" },
              { text: "Omeprazole" },
              { text: "Bisacodyl" },
              { text: "Lactulose" }
            ],
            answer: 0,
            why: "Domperidone is a prokinetic agent."
          },
          {
            id: "mcq-39",
            q: "Which agent is used to treat hepatic encephalopathy?",
            hint: "Osmotic laxative that lowers ammonia.",
            options: [
              { text: "Psyllium" },
              { text: "Lactulose" },
              { text: "Mineral oil" },
              { text: "Bisacodyl" }
            ],
            answer: 1,
            why: "Lactulose is an osmotic laxative used for hepatic encephalopathy."
          },
          {
            id: "mcq-40",
            q: "Which laxative directly stimulates sensory and enteric/parasympathetic nerves in the colonic mucosa and intramural plexus?",
            hint: "Stimulant/irritant laxative.",
            options: [
              { text: "Docusate" },
              { text: "Polycarbophil" },
              { text: "Lactulose" },
              { text: "Bisacodyl" }
            ],
            answer: 3,
            why: "Bisacodyl is a stimulant/irritant laxative that acts on the colonic mucosa and intramural plexus."
          },
          {
            id: "mcq-41",
            q: "Which drug is a neurokinin receptor antagonist used as an antiemetic?",
            hint: "NK1 antagonist.",
            options: [
              { text: "Dronabinol" },
              { text: "Hyoscine" },
              { text: "Aprepitant" },
              { text: "Domperidone" }
            ],
            answer: 2,
            why: "Aprepitant is a neurokinin receptor antagonist used as an antiemetic."
          },
          {
            id: "mcq-42",
            q: "Which agent is best for motion sickness?",
            hint: "Anticholinergic antimotion-sickness drug.",
            options: [
              { text: "Hyoscine" },
              { text: "Aprepitant" },
              { text: "Dronabinol" },
              { text: "Ondansetron" }
            ],
            answer: 0,
            why: "Hyoscine is the best agent for motion sickness."
          },
          {
            id: "mcq-43",
            q: "What are the components of Humulin N?",
            hint: "NPH = neutral protamine Hagedorn.",
            options: [
              { text: "Insulin alone" },
              { text: "Insulin + zinc + protamine + phosphate buffer" },
              { text: "Insulin + zinc only" },
              { text: "Insulin + zinc + protamine + acetone" }
            ],
            answer: 1,
            why: "Humulin N contains insulin, zinc, protamine, and phosphate buffer."
          },
          {
            id: "mcq-44",
            q: "Which adverse effect is associated with GLP-1 receptor agonists?",
            hint: "Think pancreas.",
            options: [
              { text: "Hypoglycemia only" },
              { text: "Genital yeast infections" },
              { text: "Cardiovascular risks" },
              { text: "Pancreatitis" }
            ],
            answer: 3,
            why: "GLP-1 receptor agonists are associated with pancreatitis; glinides/sulfonylureas cause hypoglycemia, TZDs cardiovascular risks, SGLT2 inhibitors genital yeast infections, and biguanides nausea."
          },
          {
            id: "mcq-45",
            q: "Which drug is FDA-approved as an abortifacient for 7 weeks?",
            hint: "Progesterone receptor antagonist.",
            options: [
              { text: "Misoprostol" },
              { text: "Dinoprostone" },
              { text: "Mifepristone" },
              { text: "Alprostadil" }
            ],
            answer: 2,
            why: "Mifepristone is FDA-approved for 7 weeks as an abortifacient."
          }
        ]
      },
      {
        id: "matching",
        title: "Part II — Matching Type",
        type: "matching",
        instructions: "Each set has a shared list of choices. Match each prompt to the best choice. Choices may be used once, more than once, or not at all unless stated otherwise.",
        sets: [
          {
            id: "match-a",
            title: "Set A — Autacoids, Pain, and Anti-Cancer",
            choices: [
              { id: "A", text: "Misoprostol" },
              { id: "B", text: "Dinoprostone" },
              { id: "C", text: "Ergonovine" },
              { id: "D", text: "Ketorolac" },
              { id: "E", text: "Codeine" },
              { id: "F", text: "Fentanyl" },
              { id: "G", text: "Indomethacin" },
              { id: "H", text: "Rofecoxib" }
            ],
            items: [
              {
                id: "match-a-01",
                prompt: "Prevents NSAID-induced gastric ulceration",
                hint: "PGE1 analogue for ulcer prophylaxis.",
                answer: "A",
                why: "Misoprostol is a prostaglandin E1 analogue that helps prevent NSAID-induced gastric ulceration by reducing gastric acid secretion and protecting the mucosa."
              },
              {
                id: "match-a-02",
                prompt: "Induces abortion at less than 28 weeks and can also induce full-term labor",
                hint: "PGE2 analogue for labor/abortion.",
                answer: "B",
                why: "Dinoprostone (PGE2) is used to induce abortion before 28 weeks and to induce full-term labor."
              },
              {
                id: "match-a-03",
                prompt: "Used for postpartum hemorrhage, migraine, and headaches",
                hint: "Ergot alkaloid.",
                answer: "C",
                why: "Ergonovine is an ergot alkaloid used for postpartum hemorrhage, migraine, and headaches."
              },
              {
                id: "match-a-04",
                prompt: "As effective as morphine or meperidine for short-term relief of moderate-to-severe pain",
                hint: "Potent short-term NSAID.",
                answer: "D",
                why: "Ketorolac is an NSAID with analgesic efficacy comparable to morphine or meperidine for short-term moderate-to-severe pain."
              },
              {
                id: "match-a-05",
                prompt: "Narcotic analgesic that is not analgesic until metabolized to morphine",
                hint: "Prodrug opioid.",
                answer: "E",
                why: "Codeine must be metabolized to morphine to produce analgesia."
              }
            ]
          },
          {
            id: "match-b",
            title: "Set B — Antiarrhythmic Classes",
            choices: [
              { id: "A", text: "Class Ia" },
              { id: "B", text: "Class Ib" },
              { id: "C", text: "Class Ic" },
              { id: "D", text: "Class III" },
              { id: "E", text: "Class IV" },
              { id: "F", text: "Phase 0" },
              { id: "G", text: "Phase 2" },
              { id: "H", text: "Phase 3" }
            ],
            items: [
              {
                id: "match-b-01",
                prompt: "Propafenone belongs to which antiarrhythmic class?",
                hint: "Class Ic.",
                answer: "C",
                why: "Propafenone is a Class Ic sodium channel blocker."
              },
              {
                id: "match-b-02",
                prompt: "Phenytoin belongs to which antiarrhythmic class?",
                hint: "Class Ib.",
                answer: "B",
                why: "Phenytoin is a Class Ib sodium channel blocker."
              },
              {
                id: "match-b-03",
                prompt: "Procainamide belongs to which antiarrhythmic class?",
                hint: "Class Ia.",
                answer: "A",
                why: "Procainamide is a Class Ia sodium channel blocker."
              },
              {
                id: "match-b-04",
                prompt: "Nifedipine belongs to which antiarrhythmic class?",
                hint: "Calcium channel blocker = Class IV.",
                answer: "E",
                why: "Nifedipine is a calcium channel blocker, corresponding to Class IV antiarrhythmics."
              },
              {
                id: "match-b-05",
                prompt: "Sotalol belongs to which antiarrhythmic class?",
                hint: "Beta blocker with Class III action.",
                answer: "D",
                why: "Sotalol is a Class III antiarrhythmic and also a beta blocker."
              }
            ]
          },
          {
            id: "match-c",
            title: "Set C — Gastrointestinal Drug Adverse Effects",
            choices: [
              { id: "A", text: "Cimetidine" },
              { id: "B", text: "Propantheline" },
              { id: "C", text: "Magnesium hydroxide" },
              { id: "D", text: "Bismuth" },
              { id: "E", text: "Sucralfate" },
              { id: "F", text: "Omeprazole" },
              { id: "G", text: "Domperidone" },
              { id: "H", text: "Lactulose" }
            ],
            items: [
              {
                id: "match-c-01",
                prompt: "H2 blocker associated with gynecomastia",
                hint: "H2 blocker; antiandrogen effect.",
                answer: "A",
                why: "Cimetidine, an H2-receptor blocker, can cause gynecomastia."
              },
              {
                id: "match-c-02",
                prompt: "Anticholinergic that can cause urinary retention",
                hint: "Muscarinic blocker.",
                answer: "B",
                why: "Propantheline is an anticholinergic that can cause urinary retention."
              },
              {
                id: "match-c-03",
                prompt: "Antacid that commonly causes diarrhea",
                hint: "Magnesium-containing antacid.",
                answer: "C",
                why: "Magnesium hydroxide acts as an osmotic antacid/laxative and commonly causes diarrhea."
              },
              {
                id: "match-c-04",
                prompt: "Drug that causes blackening of the stool",
                hint: "Used in H. pylori regimens.",
                answer: "D",
                why: "Bismuth can cause blackening of the stool."
              },
              {
                id: "match-c-05",
                prompt: "Mucosal protectant associated with constipation",
                hint: "Sulfated sucrose compound.",
                answer: "E",
                why: "Sucralfate is a mucosal protectant associated with constipation."
              }
            ]
          }
        ]
      }
    ]
  }
];
