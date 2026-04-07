const TriageData = {
  symptoms: [
    {
      id: "breathing_diff",
      label: "Difficulty breathing, open-mouth breathing (especially cats), or heavy panting not resolving",
      baseLevel: "Emergency"
    },
    {
      id: "seizure",
      label: "Seizure, collapsing, or sudden inability to stand",
      baseLevel: "Emergency"
    },
    {
      id: "uncontrolled_bleeding",
      label: "Uncontrolled bleeding from any site",
      baseLevel: "Emergency"
    },
    {
      id: "toxin_ingestion",
      label: "Ingestion of known toxin (grapes, chocolate, antifreeze, human meds, lilies for cats)",
      baseLevel: "Emergency"
    },
    {
      id: "straining_urine",
      label: "Straining to urinate or unable to urinate",
      baseLevel: "Urgent", // Logic layer will escalate to Emergency if Cat
      specialEscalation: { condition: "species===cat", to: "Emergency", reason: "Blocked cats are life-threatening emergencies." }
    },
    {
      id: "vomiting_multi",
      label: "Repeated vomiting (more than 2 times in 12 hours) or unable to keep water down",
      baseLevel: "Urgent"
    },
    {
      id: "diarrhea_blood",
      label: "Diarrhea with significant amount of blood",
      baseLevel: "Urgent"
    },
    {
      id: "not_eating",
      label: "Not eating or drinking for more than 24 hours (12 hours for kittens/puppies)",
      baseLevel: "Urgent"
    },
    {
      id: "vomiting_single",
      label: "A single episode of vomiting, but acting normal otherwise",
      baseLevel: "Monitor"
    },
    {
      id: "diarrhea_mild",
      label: "Mild, soft stool or single incidence of diarrhea",
      baseLevel: "Monitor"
    },
    {
      id: "limping_mild",
      label: "Mild limping but still putting weight on the affected leg",
      baseLevel: "Monitor"
    },
    {
      id: "itchy",
      label: "Itchy skin, scratching, or mild hair loss",
      baseLevel: "Monitor"
    }
  ],
  
  causes: {
    "breathing_diff": [
      { name: "Asthma or Allergic Airway Disease", description: "Common in cats. Inflammation of the airways causing spasms." },
      { name: "Congestive Heart Failure", description: "Fluid accumulation in the lungs due to a failing heart." },
      { name: "Upper Airway Obstruction", description: "Something blocking the throat or trachea." }
    ],
    "seizure": [
      { name: "Idiopathic Epilepsy", description: "A genetic disorder causing recurrent seizures." },
      { name: "Toxin Exposure", description: "Ingestion of a poisonous substance affecting the nervous system." },
      { name: "Metabolic Imbalance", description: "Such as dangerously low blood sugar or liver issues." }
    ],
    "straining_urine": [
      { name: "Urinary Tract Infection (UTI)", description: "Bacterial infection causing inflammation and urge to urinate." },
      { name: "Feline Lower Urinary Tract Disease (FLUTD) or Urethral Blockage", description: "Crystals, stones, or mucus blocking the urethra. Fatal if untreated in male cats." },
      { name: "Bladder Stones", description: "Mineral formations inside the bladder causing irritation." }
    ],
    "vomiting_multi": [
      { name: "Gastroenteritis", description: "Inflammation of the stomach and intestines, often due to dietary indiscretion." },
      { name: "Foreign Body Obstruction", description: "Inability to pass a swallowed object (toy, sock, bone) usually requiring surgery." },
      { name: "Pancreatitis", description: "Severe inflammation of the pancreas, very painful." }
    ],
    "vomiting_single": [
      { name: "Dietary Indiscretion", description: "Ate something slightly upsetting but passing." },
      { name: "Hairball", description: "Very common in cats passing accumulated fur." }
    ],
    "limping_mild": [
      { name: "Soft Tissue Sprain", description: "A minor muscle or ligament strain from playing or jumping." },
      { name: "Arthritis", description: "Chronic joint inflammation, common in older pets." }
    ]
  },
  
  guidance: {
    "Emergency": "Proceed to the nearest open emergency veterinary clinic immediately. Do NOT delay. Time is critical.",
    "Urgent": "Call your primary veterinarian to schedule an appointment for today. If they are closed, consider an urgent care or ER vet.",
    "Monitor": "Monitor your pet closely at home for the next 12-24 hours. Ensure they have fresh water. If symptoms worsen, change, or persist, contact your vet."
  }
};
