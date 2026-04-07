class TriageLogic {
  constructor(data) {
    this.symptoms = data.symptoms;
    this.causesOptions = data.causes;
    this.guidanceOptions = data.guidance;
  }

  evaluateCases(intakeState) {
    const { species, ageGroup, selectedSymptoms, duration, severity } = intakeState;
    
    // Result object
    let finalLevel = "Monitor";
    let matchedSymptomInfo = [];

    // Filter logic rules based on user symptoms
    const rules = this.symptoms.filter(s => selectedSymptoms.includes(s.id));

    rules.forEach(rule => {
      let symptomLevel = rule.baseLevel;

      // Special Escalations
      if (rule.specialEscalation && rule.specialEscalation.condition) {
        // e.g., "species===cat"
        if (rule.specialEscalation.condition === "species===cat" && species === "cat") {
          symptomLevel = rule.specialEscalation.to;
          matchedSymptomInfo.push(`Cats with straining urination are evaluated as ${symptomLevel} due to life-threatening blockage risk.`);
        }
      }

      // Age based escalation (puppies/kittens)
      if (ageGroup === "baby" && symptomLevel === "Monitor" && (rule.id.includes("vomiting") || rule.id.includes("diarrhea"))) {
        symptomLevel = "Urgent";
        matchedSymptomInfo.push(`Puppies and kittens dehydrate quickly, so mild symptoms are elevated to Urgent.`);
      }

      // Determine highest severity
      finalLevel = this._getHighestLevel(finalLevel, symptomLevel);
    });

    // Check duration and override severity flag overrides
    if (severity === "severe" && finalLevel !== "Emergency") {
      finalLevel = "Emergency";
      matchedSymptomInfo.push("User indicated the pet is in severe pain or completely unresponsive, escalating to Emergency.");
    }
    
    if (duration === "days" && finalLevel === "Monitor") {
      finalLevel = "Urgent";
      matchedSymptomInfo.push("Symptoms lasting multiple days escalated to Urgent.");
    }

    // Determine basic causes for the most pressing symptom
    const mainSymptomId = selectedSymptoms.find(sId => this.causesOptions[sId]) || null;
    let causes = [];
    if (mainSymptomId) {
       causes = this.causesOptions[mainSymptomId];
    } else {
       causes = [{name: "General discomfort", description: "Symptom set is broad and requires veterinary review."}];
    }

    return {
      triageLevel: finalLevel,
      explanations: matchedSymptomInfo.length > 0 ? matchedSymptomInfo : [`Based on your inputs, the situation is classified as ${finalLevel}.`],
      causes: causes,
      guidance: this.guidanceOptions[finalLevel]
    };
  }

  _getHighestLevel(current, candidate) {
    const hierarchy = { "Emergency": 3, "Urgent": 2, "Monitor": 1 };
    if (hierarchy[candidate] > hierarchy[current]) {
      return candidate;
    }
    return current;
  }
}
