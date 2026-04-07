// Ensure DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  initApp();
});

let currentSelections = {
  birdType: '',
  age: '',
  multipleBirds: false,
  category: '',
  symptoms: [],
  duration: '',
  trajectory: ''
};

function initApp() {
  // Populate categories
  const catContainer = document.getElementById('categories-container');
  if (catContainer && APP_DATA && APP_DATA.symptomCategories) {
    let catHtml = '';
    APP_DATA.symptomCategories.forEach((cat, index) => {
      catHtml += `
        <label class="checkbox-label" style="margin-bottom: 8px;">
          <input type="radio" name="main-category" value="${cat.id}" ${index === 0 ? 'checked' : ''}>
          ${cat.label}
        </label>
      `;
    });
    catContainer.innerHTML = catHtml;
  }

  // Populate educational tabs
  populateEducation();
  
  // Load history
  updateHistoryViews();

  // Reset checker state on load
  resetSymptomChecker();
}

function navigate(viewId) {
  // Hide all views
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  document.querySelectorAll('nav button').forEach(b => b.classList.remove('active'));
  
  // Show selected view
  document.getElementById('view-' + viewId).classList.add('active');
  document.getElementById('nav-' + viewId).classList.add('active');

  // Specific view actions
  if (viewId === 'symptom-checker') {
    resetSymptomChecker();
  } else if (viewId === 'history' || viewId === 'home') {
    updateHistoryViews();
  }
}

function resetSymptomChecker() {
  document.getElementById('sc-step-1').style.display = 'block';
  document.getElementById('sc-step-2').style.display = 'none';
  document.getElementById('bird-type').value = '';
  document.getElementById('bird-age').value = '';
  
  // Uncheck all symptoms
  document.querySelectorAll('input[name="symptom-checkbox"]').forEach(c => c.checked = false);
  
  currentSelections = {
    birdType: '', age: '', multipleBirds: false, category: '', symptoms: [], duration: '', trajectory: 'stable'
  };
}

function goToStep2() {
  currentSelections.birdType = document.getElementById('bird-type').value;
  currentSelections.age = document.getElementById('bird-age').value;
  
  const mbNode = document.querySelector('input[name="multiple-birds"]:checked');
  currentSelections.multipleBirds = mbNode ? mbNode.value === 'multiple' : false;

  const catNode = document.querySelector('input[name="main-category"]:checked');
  currentSelections.category = catNode ? catNode.value : '';

  if (!currentSelections.category) {
    alert("Please select a main concern category.");
    return;
  }

  // Populate step 2 symptoms based on category
  const symContainer = document.getElementById('symptoms-container');
  
  let relevantSymptoms = APP_DATA.symptoms.filter(s => s.categories.includes(currentSelections.category));
  
  // Always include standard "other" symptoms so they aren't missed
  const extraIds = ['others_affected', 'weather_stress', 'recent_birds'];
  APP_DATA.symptoms.forEach(s => {
    if (extraIds.includes(s.id) && !relevantSymptoms.includes(s)) {
      relevantSymptoms.push(s);
    }
  });

  let html = '';
  relevantSymptoms.forEach(sym => {
    html += `
      <label class="checkbox-label">
        <input type="checkbox" name="symptom-checkbox" value="${sym.id}">
        ${sym.label}
      </label>
    `;
  });

  if (html === '') {
    html = `<p>No specific sub-symptoms for this category. You can proceed below.</p>`;
  }

  symContainer.innerHTML = html;

  // Swap views
  document.getElementById('sc-step-1').style.display = 'none';
  document.getElementById('sc-step-2').style.display = 'block';
}

function submitTriage() {
  // Gather step 2 data
  const symNodes = document.querySelectorAll('input[name="symptom-checkbox"]:checked');
  const selectedSymptoms = Array.from(symNodes).map(n => n.value);
  currentSelections.symptoms = selectedSymptoms;

  currentSelections.duration = document.getElementById('duration').value;
  
  const trajNode = document.querySelector('input[name="trajectory"]:checked');
  currentSelections.trajectory = trajNode ? trajNode.value : 'stable';

  // Evaluate
  const result = APP_DATA.evaluateTriage(currentSelections);
  const concerns = APP_DATA.getConcerns(selectedSymptoms);

  displayResults(result, concerns);
  saveToHistory(result);
  
  // Change view
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  document.getElementById('view-triage-results').classList.add('active');
}

function displayResults(result, concerns) {
  const container = document.getElementById('triage-output-container');
  const d = new Date().toLocaleDateString();

  let badgesHtml = `
    <span style="font-size: 0.9em; margin-right: 10px;">🕒 ${d}</span>
    <span style="font-size: 0.9em;">Type: ${currentSelections.birdType || 'Unknown'} | Age: ${currentSelections.age || 'Unknown'}</span>
  `;

  let html = `
    <div class="card level-${result.level}">
      <div class="card-header">
        <h2 style="margin:0;">Assessment: <span class="tag-${result.level}">${result.title}</span></h2>
      </div>
      <div style="margin-bottom: var(--spacing-md); color: var(--text-secondary);">${badgesHtml}</div>
      <p><strong>Reasoning:</strong> ${result.reason}</p>
      <div class="alert alert-warning" style="margin-top: var(--spacing-md);">
        <strong>Immediate Steps:</strong> ${result.steps}
      </div>
  `;

  if (result.flockWarning) {
    html += `
      <div class="alert alert-warning" style="background-color: rgba(237, 85, 101, 0.2); border-left-color: var(--emergency);">
        <strong>Flock Warning:</strong> Symptoms suggest a potentially highly contagious or serious flock issue. Stop all movement of birds on/off your property immediately and seek professional guidance.
      </div>
    `;
  }

  html += `</div>`;
  container.innerHTML = html;

  // Display Concerns
  const cContainer = document.getElementById('triage-concerns-container');
  let cHtml = '';
  concerns.forEach(c => {
    cHtml += `
      <div class="card" style="margin-bottom: 10px;">
        <h4 style="color: var(--accent-color);">${c.title}</h4>
        <p style="margin-bottom:4px; font-size: 0.9em;"><strong>Why it fits:</strong> ${c.why}</p>
        <p style="margin-bottom:4px; font-size: 0.9em;"><strong>Signs to verify:</strong> ${c.signs}</p>
        <p style="margin-bottom:4px; font-size: 0.9em;"><strong>Watch for:</strong> ${c.watch} (${c.serious})</p>
      </div>
    `;
  });
  cContainer.innerHTML = cHtml;

  // Display Care
  const careContainer = document.getElementById('triage-care-container');
  let careHtml = '';
  APP_DATA.supportiveCare.forEach(tip => {
    careHtml += `<li style="margin-bottom: 8px;">${tip}</li>`;
  });
  careContainer.innerHTML = careHtml;
}

// History Management
function saveToHistory(result) {
  let history = JSON.parse(localStorage.getItem('chicken_triage_hist') || '[]');
  const record = {
    date: new Date().toLocaleString(),
    resultLevel: result.level,
    resultTitle: result.title,
    selections: currentSelections
  };
  history.unshift(record); // Add to beginning
  if(history.length > 50) history.pop(); // Keep max 50
  localStorage.setItem('chicken_triage_hist', JSON.stringify(history));
}

function updateHistoryViews() {
  let history = JSON.parse(localStorage.getItem('chicken_triage_hist') || '[]');
  
  // Quick history on Home
  const qContainer = document.getElementById('quick-history-list');
  const qCard = document.getElementById('quick-history-card');
  if (history.length > 0) {
    qCard.style.display = 'block';
    let qHtml = '';
    history.slice(0, 3).forEach(h => {
      qHtml += `<div class="history-item">
        <div class="history-meta"><span>${h.date}</span> <span class="tag-${h.resultLevel}">${h.resultLevel}</span></div>
        <div style="font-size: 0.9em; color: var(--text-secondary);">Concern: ${h.selections.category}</div>
      </div>`;
    });
    qContainer.innerHTML = qHtml;
  } else {
    qCard.style.display = 'none';
  }

  // Full history
  const fullContainer = document.getElementById('full-history-list');
  if (history.length > 0) {
    let fHtml = '';
    history.forEach(h => {
      fHtml += `<div class="history-item">
        <div class="history-meta"><span>${h.date}</span> <span class="tag-${h.resultLevel}">${h.resultLevel}</span></div>
        <div style="font-size: 0.9em; color: var(--text-secondary);">
          Type: ${h.selections.birdType || 'Unknown'} | Multiple: ${h.selections.multipleBirds ? 'Yes' : 'No'} | Category: ${h.selections.category}
        </div>
      </div>`;
    });
    fullContainer.innerHTML = fHtml;
  } else {
    fullContainer.innerHTML = '<p>No history found. Complete a symptom check to see it here.</p>';
  }
}

function clearHistory() {
  if (confirm("Are you sure you want to clear all local symptom checks?")) {
    localStorage.removeItem('chicken_triage_hist');
    updateHistoryViews();
  }
}

// Education Tab Toggling
function showLibraryTab(tabId) {
  // Update buttons
  const buttons = document.querySelectorAll('#view-education .btn-secondary');
  buttons.forEach(b => {
    b.style.backgroundColor = 'var(--surface-light)';
    b.style.color = 'var(--text-primary)';
  });
  event.target.style.backgroundColor = 'var(--surface-color)';
  event.target.style.color = 'var(--accent-color)';

  // Update tabs
  document.querySelectorAll('.lib-tab').forEach(t => t.style.display = 'none');
  document.getElementById('lib-' + tabId).style.display = 'block';
}

function populateEducation() {
  // Concerns
  let concernsHtml = '';
  APP_DATA.educationalSections.commonConcerns.forEach(c => {
    concernsHtml += `
      <div class="card">
        <h3 style="color:var(--accent-color);">${c.title}</h3>
        <p><strong>What it is:</strong> ${c.what}</p>
        <p><strong>Common Signs:</strong> ${c.signs}</p>
        <p><strong>First Action:</strong> ${c.action}</p>
        <p><strong>Isolate?</strong> ${c.isolate}</p>
        <p style="color: var(--urgent);"><strong>When to call vet:</strong> ${c.vet}</p>
      </div>
    `;
  });
  document.getElementById('lib-concerns').innerHTML = concernsHtml;

  // Brooder
  let brooderHtml = '<div class="card"><h3>Brooder Basics</h3><ul>';
  APP_DATA.educationalSections.brooderBasics.forEach(t => brooderHtml += `<li style="margin-bottom:8px;">${t}</li>`);
  brooderHtml += '</ul></div>';
  document.getElementById('lib-brooder').innerHTML = brooderHtml;

  // Safety
  let safetyHtml = '<div class="card"><h3>Flock Safety & Biosecurity</h3><ul>';
  APP_DATA.educationalSections.flockSafety.forEach(t => safetyHtml += `<li style="margin-bottom:8px;">${t}</li>`);
  safetyHtml += '</ul></div>';
  document.getElementById('lib-safety').innerHTML = safetyHtml;

  // Normal vs Abnormal
  let vHtml = `
    <div class="card">
      <h3 style="color: var(--routine);">Healthy / Normal Behavior</h3>
      <ul>
  `;
  APP_DATA.educationalSections.normalVsAbnormal.normal.forEach(t => vHtml += `<li style="margin-bottom:8px;">${t}</li>`);
  vHtml += `</ul></div><div class="card">
      <h3 style="color: var(--emergency);">Warning Signs</h3>
      <ul>`;
  APP_DATA.educationalSections.normalVsAbnormal.abnormal.forEach(t => vHtml += `<li style="margin-bottom:8px;">${t}</li>`);
  vHtml += `</ul></div>`;
  document.getElementById('lib-normal').innerHTML = vHtml;
}
