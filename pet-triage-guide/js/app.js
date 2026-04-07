document.addEventListener('DOMContentLoaded', () => {
  const triageLogic = new TriageLogic(TriageData);

  // State
  const state = {
    species: '',
    ageGroup: '',
    selectedSymptoms: [],
    duration: '',
    severity: ''
  };

  // DOM Elements
  const viewDisclaimer = document.getElementById('disclaimer-view');
  const viewIntake = document.getElementById('intake-wizard');
  const viewResult = document.getElementById('result-view');
  
  const step1 = document.getElementById('step-1');
  const step2 = document.getElementById('step-2');
  const steppers = document.querySelectorAll('.step');
  
  const symptomSelect = document.getElementById('symptom-select');

  // Initialization: Populate Symptoms
  TriageData.symptoms.forEach(sym => {
    const opt = document.createElement('option');
    opt.value = sym.id;
    opt.textContent = sym.label;
    symptomSelect.appendChild(opt);
  });

  // Events: Options Selection Styling
  document.querySelectorAll('.option-card').forEach(card => {
    card.addEventListener('click', (e) => {
      const radio = card.querySelector('input[type="radio"]');
      if(radio) {
        radio.checked = true;
        // removing selected class from siblings
        const groupName = radio.getAttribute('name');
        document.querySelectorAll(`input[name="${groupName}"]`).forEach(r => {
           r.closest('.option-card').classList.remove('selected');
        });
        card.classList.add('selected');

        // Update state
        if(groupName === 'species') state.species = radio.value;
        if(groupName === 'age-group') state.ageGroup = radio.value;
        if(groupName === 'duration') state.duration = radio.value;
        if(groupName === 'severity') state.severity = radio.value;
      }
    });
  });

  // Symptom Event
  symptomSelect.addEventListener('change', (e) => {
    state.selectedSymptoms = [e.target.value];
  });

  // Flow Controls
  document.getElementById('btn-accept').addEventListener('click', () => {
    viewDisclaimer.classList.add('hidden');
    viewIntake.classList.remove('hidden');
  });

  document.getElementById('btn-next-1').addEventListener('click', () => {
    if(!state.species || !state.ageGroup) {
      alert("Please select species and age group to continue.");
      return;
    }
    step1.classList.add('hidden');
    step2.classList.remove('hidden');
    steppers[0].classList.add('completed');
    steppers[1].classList.add('active');
  });

  document.getElementById('btn-back-2').addEventListener('click', () => {
    step2.classList.add('hidden');
    step1.classList.remove('hidden');
    steppers[1].classList.remove('active');
    steppers[0].classList.remove('completed');
  });

  document.getElementById('btn-next-2').addEventListener('click', () => {
    if(state.selectedSymptoms.length === 0 || !state.duration || !state.severity) {
      alert("Please select a primary symptom, duration, and severity.");
      return;
    }
    steppers[1].classList.add('completed');
    steppers[2].classList.add('active');
    steppers[2].classList.add('completed');
    
    // Evaluate Result
    evaluateAndShowResult();
  });

  document.getElementById('btn-restart').addEventListener('click', () => {
    window.location.reload();
  });

  function evaluateAndShowResult() {
    viewIntake.classList.add('hidden');
    viewResult.classList.remove('hidden');

    const result = triageLogic.evaluateCases(state);
    const resultBox = document.getElementById('result-content');

    let levelClass = result.triageLevel.toLowerCase();

    let explanationsHTML = result.explanations.map(exp => `<p>ℹ️ ${exp}</p>`).join('');
    
    let causesHTML = '';
    if (result.causes && result.causes.length > 0) {
      const lis = result.causes.map(c => `<li><strong>${c.name}:</strong> ${c.description}</li>`).join('');
      causesHTML = `
        <div class="causes-list">
          <h3>Common Potential Causes</h3>
          <ul>${lis}</ul>
        </div>
      `;
    }

    resultBox.innerHTML = `
      <div class="result-badge result-${levelClass}">
        CLASSIFICATION: ${result.triageLevel.toUpperCase()}
      </div>
      <h2>Action Plan</h2>
      <div class="explanation-box disclaimer-box" style="border-left-color: var(--color-${levelClass}); background-color: var(--color-${levelClass}-bg)">
         <strong>Guidance:</strong> ${result.guidance}
      </div>

      <div class="explanation-box">
        <h3>Why this classification?</h3>
        ${explanationsHTML}
      </div>

      ${causesHTML}
    `;
  }
});
