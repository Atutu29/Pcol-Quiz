/* PHARM 126 quiz bank.
   Add another quiz by appending an object with { title, questions }.
   Question shape: { q, hint, options: [{ text, why }], answer }
   `answer` is the zero-based index of the correct option.
   `why` is shown for the correct answer or for whichever wrong drug you chose. */
window.QUIZ_BANK = [
  {
    title: "5-Question Quiz",
    questions: [
      {
        q: "Which drug is a prostaglandin E1 analogue that helps prevent NSAID-induced gastric ulcers mainly by inhibiting gastric acid secretion?",
        hint: "Think of a prostaglandin E1 analogue. One of these is used specifically to prevent NSAID-induced GI ulcers.",
        options: [
          {
            text: "Alprostadil",
            why: "Alprostadil is a prostaglandin E1 analogue used to keep the ductus arteriosus open and to treat erectile dysfunction; it is not the standard agent for preventing NSAID-induced GI ulcers."
          },
          {
            text: "Misoprostol",
            why: "Misoprostol is a prostaglandin E1 analogue used to prevent NSAID-induced GI ulcers; prostaglandins reduce gastric acid secretion and help protect the mucosa."
          },
          {
            text: "Dinoprostone",
            why: "Dinoprostone is a prostaglandin E2 analogue used to induce abortion before 28 weeks or to induce full-term labor, not to prevent NSAID-induced ulcers."
          },
          {
            text: "Montelukast",
            why: "Montelukast is a leukotriene receptor antagonist used for asthma and allergic rhinitis; it is not a prostaglandin analogue."
          }
        ],
        answer: 1
      },
      {
        q: "Which NSAID is a prodrug whose sulfide metabolite is more than 500 times more potent as a COX inhibitor than the parent drug?",
        hint: "Look for a prodrug whose active sulfide metabolite provides most of the COX inhibition.",
        options: [
          {
            text: "Sulindac",
            why: "Sulindac is a prodrug; its sulfide metabolite is more than 500 times more potent as a COX inhibitor than the parent drug and has a lower incidence of side effects than indomethacin."
          },
          {
            text: "Indomethacin",
            why: "Indomethacin is an NSAID that reversibly inhibits COX (and can help close a patent ductus arteriosus in premature infants); it is not the sulfide-metabolite prodrug described here."
          },
          {
            text: "Diclofenac",
            why: "Diclofenac is a potent COX inhibitor (more potent than naproxen or indomethacin) associated with elevated transaminases and hepatitis; it is not a sulfoxide prodrug."
          },
          {
            text: "Ketorolac",
            why: "Ketorolac is a potent NSAID used for short-term relief of moderate to severe pain; it is not a prodrug."
          }
        ],
        answer: 0
      },
      {
        q: "Which opioid is about 80–100 times more potent than morphine, has a rapid onset with a very short half-life, and is available as a patch for stable pain?",
        hint: "It is a highly potent opioid with a rapid onset, a very short half-life, and a transdermal patch formulation.",
        options: [
          {
            text: "Codeine",
            why: "Codeine is a weaker opioid that must be metabolized to morphine for analgesia; it is not 80–100 times more potent than morphine."
          },
          {
            text: "Oxycodone",
            why: "Oxycodone is about 1.5–2 times more potent than morphine, not 80–100 times more potent."
          },
          {
            text: "Fentanyl",
            why: "Fentanyl is 80–100 times more potent than morphine, has a rapid onset and a very short half-life, and is available as a patch for stable pain."
          },
          {
            text: "Tramadol",
            why: "Tramadol is an oral, centrally acting analgesic with weak opioid activity, used for moderate to moderately severe pain; it is not a highly potent opioid."
          }
        ],
        answer: 2
      },
      {
        q: "Which anticancer drug is a prodrug converted to SN-38, inhibits topoisomerase I, and commonly causes diarrhea?",
        hint: "Think camptothecin prodrug: it is metabolized to SN-38, which inhibits topoisomerase I.",
        options: [
          {
            text: "Topotecan",
            why: "Topotecan is also a topoisomerase I inhibitor (used for metastatic ovarian cancer and cisplatin-resistant neoplasms), but it is not the prodrug converted to SN-38; its adverse effects include neutropenia and thrombocytopenia."
          },
          {
            text: "Irinotecan",
            why: "Irinotecan is a prodrug converted to the active topoisomerase I inhibitor SN-38; diarrhea is a characteristic adverse effect."
          },
          {
            text: "Etoposide",
            why: "Etoposide is a podophyllotoxin that inhibits topoisomerase II, not topoisomerase I, and is not converted to SN-38."
          },
          {
            text: "Doxorubicin",
            why: "Doxorubicin is an anthracycline that intercalates DNA and stabilizes topoisomerase II; it is not a topoisomerase I inhibitor or an SN-38 prodrug."
          }
        ],
        answer: 1
      },
      {
        q: "Which anticancer agent intercalates between DNA base pairs and stabilizes topoisomerase II, and is characteristically associated with cardiotoxicity and total alopecia?",
        hint: "Think anthracycline: it intercalates DNA and is known for cardiotoxicity.",
        options: [
          {
            text: "Bleomycin",
            why: "Bleomycin causes DNA strand breaks through free radicals and is associated with pulmonary toxicity/fibrosis; it does not intercalate DNA and stabilize topoisomerase II."
          },
          {
            text: "Doxorubicin",
            why: "Doxorubicin intercalates between DNA base pairs and stabilizes topoisomerase II; cardiotoxicity and total alopecia are characteristic adverse effects."
          },
          {
            text: "Methotrexate",
            why: "Methotrexate is a folic acid antagonist that blocks DHFR and nucleic acid synthesis; it is not a DNA intercalator or topoisomerase II stabilizer."
          },
          {
            text: "Vincristine",
            why: "Vincristine is a vinca alkaloid that interferes with microtubule formation; it is not a DNA intercalator and is associated with neurotoxicity."
          }
        ],
        answer: 1
      }
    ]
  }
];
