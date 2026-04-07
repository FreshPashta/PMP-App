const APP_DATA = {
  birdTypes: ['chick', 'pullet', 'laying hen', 'rooster', 'unknown'],
  ages: ['< 4 weeks', '1-5 months', '6-12 months', '1-3 years', '3+ years', 'unknown'],
  durations: ['today', '<24h', '1–3 days', '>3 days'],
  trajectories: ['stable', 'worsening', 'improving'],

  symptomCategories: [
    { id: 'respiratory', label: 'Breathing / Respiratory' },
    { id: 'appetite', label: 'Not Eating / Not Drinking' },
    { id: 'lethargy', label: 'Lethargy / Weakness' },
    { id: 'mobility', label: 'Limping / Can’t Stand' },
    { id: 'injury', label: 'Wound / Injury / Predator Attack' },
    { id: 'droppings', label: 'Diarrhea / Abnormal Droppings' },
    { id: 'abdomen', label: 'Swollen Abdomen / Straining / Egg Issue' },
    { id: 'face', label: 'Eye / Face Swelling' },
    { id: 'parasites', label: 'Mites / Lice / Vent Issues' },
    { id: 'foot', label: 'Foot Problem / Possible Bumblefoot' },
    { id: 'egg', label: 'Sudden Drop in Egg Production' },
    { id: 'behavior', label: 'Behavioral Change' },
    { id: 'chick', label: 'Chick Not Thriving' },
    { id: 'other', label: 'Other / Unsure' }
  ],

  symptoms: [
    { id: 'open_mouth_breathing', label: 'Open-mouth breathing / gasping', categories: ['respiratory'] },
    { id: 'cough_sneeze', label: 'Coughing / sneezing', categories: ['respiratory'] },
    { id: 'discharge', label: 'Nasal or eye discharge', categories: ['respiratory', 'face'] },
    { id: 'purple_comb', label: 'Purple or bluish comb / face', categories: ['respiratory', 'other'] },
    { id: 'straining', label: 'Straining without laying', categories: ['abdomen'] },
    { id: 'distended_abdomen', label: 'Distended abdomen', categories: ['abdomen'] },
    { id: 'unable_stand', label: 'Unable to walk or stand', categories: ['mobility', 'lethargy'] },
    { id: 'paralysis', label: 'Paralysis or twisted neck', categories: ['mobility', 'behavior'] },
    { id: 'blood_droppings', label: 'Blood in droppings', categories: ['droppings'] },
    { id: 'watery_droppings', label: 'Watery droppings', categories: ['droppings'] },
    { id: 'hunched', label: 'Ruffled feathers / hunched posture', categories: ['lethargy', 'behavior', 'chick'] },
    { id: 'not_eating', label: 'Not eating', categories: ['appetite'] },
    { id: 'not_drinking', label: 'Not drinking', categories: ['appetite'] },
    { id: 'weight_loss', label: 'Weight loss / thin keel', categories: ['appetite', 'lethargy'] },
    { id: 'swollen_foot', label: 'Swollen foot pad / black scab', categories: ['foot'] },
    { id: 'wound', label: 'Visible wound or puncture', categories: ['injury'] },
    { id: 'recent_birds', label: 'Recent new birds added to flock', categories: ['respiratory', 'droppings', 'behavior', 'other'] },
    { id: 'others_affected', label: 'Others in flock affected', categories: ['behavior', 'other', 'respiratory', 'droppings'] },
    { id: 'sudden_deaths', label: 'Sudden unexplained deaths in flock', categories: ['other', 'behavior'] },
    { id: 'reduced_eggs', label: 'Reduced egg production', categories: ['egg'] },
    { id: 'weather_stress', label: 'Hot weather / cold stress exposure', categories: ['behavior', 'other', 'respiratory'] },
    { id: 'collapse', label: 'Collapse / unresponsiveness', categories: ['lethargy'] },
    { id: 'bleeding', label: 'Significant bleeding', categories: ['injury'] }
  ],

  evaluateTriage: function(selections) {
    const s = selections.symptoms || [];
    const multipleAffected = selections.multipleBirds || s.includes('others_affected');
    const multipleSuddenDeaths = s.includes('sudden_deaths');

    // Emergency Level 1 Checks
    if (s.includes('open_mouth_breathing') || 
        s.includes('collapse') || 
        s.includes('bleeding') || 
        multipleSuddenDeaths || 
        (s.includes('unable_stand') && s.includes('straining')) ||
        (s.includes('purple_comb') && s.includes('lethargy')) ||
        (multipleAffected && (s.includes('paralysis') || s.includes('purple_comb') || s.includes('open_mouth_breathing')))
    ) {
      let isFlockWarning = multipleSuddenDeaths || (multipleAffected && (s.includes('open_mouth_breathing') || s.includes('paralysis')));
      return {
        level: 'Emergency',
        title: 'Emergency Response Needed',
        reason: 'The symptoms selected (e.g., severe breathing trouble, collapse, bleeding, or sudden deaths) are life-threatening and require immediate intervention.',
        steps: 'Do not wait. Separate the affected bird(s) immediately to a warm, quiet, safe place. Contact a veterinarian, avian expert, or your state agricultural department for guidance. Do not attempt unguided invasive treatments.',
        isolate: true,
        flockWarning: isFlockWarning,
        biosecurity: isFlockWarning
      };
    }

    // Urgent Level 2 Checks
    if (selections.trajectory === 'worsening' && (s.includes('lethargy') || s.includes('not_eating'))) return this.getUrgent('Worsening lethargy or lack of appetite can escalate quickly in chickens.');
    if (s.includes('not_eating') && s.includes('not_drinking')) return this.getUrgent('Failure to eat or drink will cause rapid dehydration and decline.');
    if (s.includes('watery_droppings') && s.includes('hunched')) return this.getUrgent('Repeated diarrhea with weakness may indicate serious intestinal illness or infection.');
    if (s.includes('unable_stand')) return this.getUrgent('Inability to walk or stand requires swift attention to prevent starvation or further injury.');
    if (s.includes('discharge') && multipleAffected) return this.getUrgent('Eye/nasal discharge spreading to others indicates a contagious respiratory issue.');
    if (s.includes('straining')) return this.getUrgent('Straining without laying is a strong sign of egg-binding, which can become fatal if unresolved.');
    if (s.includes('swollen_foot') && s.includes('hunched')) return this.getUrgent('Swelling and lameness indicate pain or infection (like bumblefoot) that needs treatment.');

    // Soon / Monitor Level 3 Checks
    if (s.length > 0) {
      return {
        level: 'Soon',
        title: 'Monitor Closely',
        reason: 'The symptoms shown are concerning but may not be immediately life-threatening. However, chickens hide illness well.',
        steps: 'If the bird is otherwise eating, drinking, and active, continue to monitor. Consider a temporary isolation "sick bay" to observe droppings and food intake. If symptoms worsen, contact a vet.',
        isolate: true,
        flockWarning: false,
        biosecurity: false
      };
    }

    return {
      level: 'Routine',
      title: 'Routine / Educational',
      reason: 'No severe red flags selected.',
      steps: 'Monitor normal behavior, maintain clean coops and fresh water. Review educational materials if you have husbandry questions.',
      isolate: false,
      flockWarning: false,
      biosecurity: false
    };
  },

  getUrgent: function(reasonText) {
    return {
      level: 'Urgent',
      title: 'Urgent / Same Day',
      reason: reasonText,
      steps: 'Isolate the bird immediately in a hospital cage or crate with easy access to food and water. Minimize stress. Plan to consult a veterinarian or start appropriate supportive care today.',
      isolate: true,
      flockWarning: false,
      biosecurity: false
    };
  },

  getConcerns: function(symptoms) {
    const concerns = [];
    if (symptoms.includes('open_mouth_breathing') || symptoms.includes('cough_sneeze') || symptoms.includes('discharge')) {
      concerns.push({
        title: 'Possible Respiratory Infection',
        why: 'Sneezing, coughing, discharge, or gasping are classic signs of respiratory illness.',
        signs: 'Nasal/eye discharge, swollen face, sneezing, rattling breathe.',
        watch: 'Watch for spreading to other birds, worsening breathing distress. Ensure good ventilation.',
        serious: 'Becomes emergency if breathing is labored (open-mouth, gasping).'
      });
    }
    if (symptoms.includes('straining') || symptoms.includes('distended_abdomen')) {
      concerns.push({
        title: 'Possible Egg-Binding / Reproductive Issue',
        why: 'Straining or a swollen abdomen in a laying hen often points to reproductive tract issues.',
        signs: 'Frequent visits to nest box without result, penguin-like waddle, lethargy.',
        watch: 'Watch for passing of the egg. Keep them in a dark, warm, quiet space.',
        serious: 'Becomes emergency if she collapses, struggles to breathe, or parts prolapse.'
      });
    }
    if (symptoms.includes('blood_droppings') || symptoms.includes('watery_droppings') && symptoms.includes('hunched')) {
      concerns.push({
        title: 'Possible Coccidiosis or Intestinal Illness',
        why: 'Blood in stool or severe diarrhea with weakness is extremely common with internal infections or parasites, especially coccidia.',
        signs: 'Lethargy, bloody or mucousy poop, pale comb.',
        watch: 'Watch flock droppings carefully, maintain dry bedding.',
        serious: 'Becomes urgent/emergency if bird stops drinking or multiple birds fall ill.'
      });
    }
    if (symptoms.includes('swollen_foot')) {
      concerns.push({
        title: 'Possible Bumblefoot',
        why: 'A swollen foot pad (often with a dark scab) is classic bumblefoot (staph infection).',
        signs: 'Limping, hot/swollen foot pad, dark lesion on bottom of foot.',
        watch: 'Make roosts lower, check for sharp objects in pen.',
        serious: 'Becomes urgent if infection tracks up the leg or bird stops eating.'
      });
    }
    if (symptoms.includes('weather_stress')) {
      concerns.push({
        title: 'Possible Heat or Cold Stress',
        why: 'Extreme weather can cause panting, lethargy, or frostbite.',
        signs: 'Panting, holding wings away from body (heat); pale/black comb tips (cold).',
        watch: 'Provide shade, cool water, ventilation.',
        serious: 'Becomes emergency if heat stroke (collapse) occurs.'
      });
    }
    if (symptoms.includes('wound') || symptoms.includes('bleeding')) {
      concerns.push({
        title: 'Possible Injury / Predator Attack',
        why: 'Visible wounds or bleeding indicate trauma.',
        signs: 'Missing feathers, lacerations, bleeding, shock.',
        watch: 'Clean wound gently, isolate to prevent flock mates from pecking at blood.',
        serious: 'Becomes emergency if bleeding cannot be stopped or deep punctures are present.'
      });
    }

    if (concerns.length === 0) {
      concerns.push({
        title: 'Possible General Illness or Management Issue',
        why: 'Chickens mask illness. General lethargy can mean many things.',
        signs: 'Hunched posture, hiding, changes in eating/drinking.',
        watch: 'Monitor closely in isolation. Note droppings.',
        serious: 'If bird stops drinking entirely or collapses.'
      });
    }

    return concerns.slice(0, 6);
  },

  supportiveCare: [
    "Isolate in a calm, safe, warm or temperature-appropriate sick bay (like a dog crate).",
    "Provide easy access to fresh water and their usual feed.",
    "Monitor droppings, breathing, posture, and appetite closely.",
    "Reduce handling stress.",
    "Separate from bullying flock mates.",
    "Keep bedding clean, dry, and avoid cedar shavings.",
    "Quarantine any new or returning birds before introducing to the flock.",
    "Clean feeders and waterers.",
    "Maintain proper brooder heat for chicks.",
    "Use multiple feed and water stations in flocks with bullying.",
    "Reintroduce birds gradually after isolation."
  ],

  educationalSections: {
    commonConcerns: [
      {
        title: "Respiratory Illness Signs",
        what: "Infections of the respiratory tract, very common and often contagious in flocks.",
        signs: "Sneezing, coughing, nasal/eye discharge, swollen facial tissue, rattling sounds.",
        action: "Ensure good coop ventilation without drafts. Remove wet bedding.",
        isolate: "Yes, immediately isolate symptomatic birds.",
        vet: "If breathing is labored (open mouth/gasping), or if it spreads rapidly through the flock."
      },
      {
        title: "Egg-Binding Basics",
        what: "When a hen is unable to pass an egg stuck in her reproductive tract. This is life-threatening.",
        signs: "Straining like she is trying to lay, penguin walking, lethargy, swollen vent area.",
        action: "Provide a dark, quiet, warm, and humid isolation space. You can offer a warm (not hot) shallow bath or calcium supplement (like crushed Tums) if you know how.",
        isolate: "Yes, to give her quiet space to lay.",
        vet: "If she does not pass the egg within a few hours and her condition worsens, or if parts prolapse."
      },
      {
        title: "Coccidiosis",
        what: "A common intestinal parasite illness, especially deadly to young chicks and pullets.",
        signs: "Bloody or very mucousy diarrhea, severe lethargy, hunched posture, pale combs.",
        action: "Keep the brooder or coop extremely dry. Coccidia thrive in wet, warm conditions.",
        isolate: "Yes, though the whole flock may be exposed.",
        vet: "If bloody diarrhea is seen, you may need a specific medication (Amprolium) which is often available at feed stores or via a vet. Call a vet if birds are collapsing."
      },
      {
        title: "Bumblefoot",
        what: "A staph infection in the pad of the foot, usually caused by a small cut or splinter.",
        signs: "Limping, a swollen, warm foot pad, usually with a dark, hardened scab on the bottom.",
        action: "Clean the foot. Keep the coop litter deep and clean. Lower roosting bars to prevent heavy landings.",
        isolate: "Only if other birds are pecking at it.",
        vet: "If the foot is severely swollen, hot, or if infection travels up the leg. Do not attempt unsterile surgery at home."
      },
      {
        title: "Mites & Lice",
        what: "External parasites that suck blood (mites) or eat skin debris (lice).",
        signs: "Dirty vent feathers, decreased egg production, pale combs, birds constantly preening or restless, visible crawling bugs near vent or under wings.",
        action: "Provide a good dust bath (dry dirt, wood ash, sand). Clean the coop thoroughly.",
        isolate: "No, you usually must treat the entire flock and the coop.",
        vet: "If infestations are severe and birds are anemic (very pale comb, extremely weak)."
      },
      {
        title: "Wounds & Predators",
        what: "Injuries from hawks, dogs, raccoons, or flock mates.",
        signs: "Bleeding, missing feathers, punctures, shock.",
        action: "Stop bleeding with gentle pressure. Clean gently with saline or chlorhexidine. Apply plain triple-antibiotic ointment (no pain relief additives).",
        isolate: "Yes, immediately. Chickens will relentlessly peck at red/blood on other chickens.",
        vet: "If punctures are deep, bones are broken, or stitches are needed."
      },
      {
        title: "Heat Stress",
        what: "Chickens are very susceptible to high temperatures.",
        signs: "Panting, holding wings away from body, lethargy, reduced egg laying.",
        action: "Provide deep shade, chilled water (add ice), and fans if possible. Do not force them to move.",
        isolate: "Only to move to a cooler space if completely overcome.",
        vet: "If the bird collapses or becomes unresponsive."
      },
      {
        title: "Crop Concerns",
        what: "The crop (a pouch on the chest) can become impacted (stuck full of fibrous material) or sour (yeast infection).",
        signs: "A large, squishy, foul-smelling crop that doesn't empty overnight (sour crop), or a hard, tennis-ball-like crop (impacted).",
        action: "Remove food for 12 hours. Ensure access to water. Gently massage the crop.",
        isolate: "Yes, to monitor if food is passing.",
        vet: "If the crop won't empty after 24 hours, or the bird is losing weight."
      },
      {
        title: "Bullying & Pecking",
        what: "Flock dynamics can turn violent, resulting in feather loss and injury.",
        signs: "Missing feathers on back or head, hiding, lack of access to food.",
        action: "Add more space, multiple feed/water stations. Provide boredom busters (hanging cabbage). Put 'Pinless Peepers' on the aggressor.",
        isolate: "Isolate the *aggressor* if possible, or the victim if they are bleeding.",
        vet: "Rarely needed unless injuries are severe."
      }
    ],
    brooderBasics: [
      "Keep chicks drafted free. Start brooder temperature around 95°F (35°C) directly under the heat source.",
      "Reduce the temperature by 5°F each week until they are fully feathered (around 6 weeks).",
      "Avoid overcrowding; chicks grow remarkably fast and need space to escape the heat.",
      "Use safe bedding like large-flake pine shavings (never cedar, its oils are toxic).",
      "Show chicks water first by gently dipping their beaks.",
      "Feed a quality chick starter crumble.",
      "If chicks are huddled tightly beneath the heater, they are too cold. If they are pushed to the far edges, panting, they are too hot.",
      "Thriving chicks have periods of energetic running/eating followed by deep sleep (which can sometimes look startlingly like they are dead, until you tap the floor)."
    ],
    flockSafety: [
      "Quarantine new or returning birds for at least 30 days before introducing them to your flock.",
      "Use dedicated shoes or boots for your coop to avoid tracking in diseases from wild birds or feed stores.",
      "Reduce contact with wild birds by securing feed and keeping runs covered.",
      "Secure all feed in metal bins to deter rodents, which carry diseases.",
      "Refresh water sources daily and scrub them weekly.",
      "Do not share poultry equipment with neighbors unless thoroughly bleached.",
      "Watch the flock closely. A sudden drop in egg production, appetite, behavior, or sudden deaths are major red flags.",
      "If multiple birds become sick suddenly, contact your state agricultural department or a vet immediately—do not move birds off your property without guidance to prevent spreading contagious outbreak diseases."
    ],
    normalVsAbnormal: {
      normal: [
        "Preening their feathers",
        "Dust bathing together in dry dirt",
        "Foraging and scratching the ground constantly",
        "Perching at night",
        "Establishing a pecking order (some minor chasing)",
        "Loud 'egg songs' after laying",
        "Clear, bright eyes and alert posture"
      ],
      abnormal: [
        "Isolating from the rest of the flock",
        "Sitting hunched with puffed-up feathers all day",
        "Reduced eating or drinking",
        "Weakness or lethargy",
        "Labored breathing, tail-bobbing while breathing, or gasping",
        "Abnormal droppings (bloody, foamy yellow, extremely watery)",
        "Very pale, purple, or bluish comb",
        "Enlarged, sluggish abdomen",
        "Lameness, limping, or paralysis"
      ]
    }
  }
};
