// App State
let currentState = {
  currentLanguage: 'en',
  activeView: 'home',
  activeCategory: null,
  currentQuestionIndex: -1,
  answers: {},
  draftFields: {},
  activeNoticeTemplate: 'deposit',
  dpdpAccepted: false,
  disclaimerAccepted: false
};

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
  // Load State from LocalStorage (DPDP compliance - data remains local)
  currentState.currentLanguage = localStorage.getItem('ns_lang') || 'en';
  currentState.dpdpAccepted = localStorage.getItem('ns_dpdp') === 'true';
  currentState.disclaimerAccepted = localStorage.getItem('ns_disclaimer') === 'true';

  // Load User Submitted Support Queries
  const queriesRaw = localStorage.getItem('ns_queries');
  currentState.queries = queriesRaw ? JSON.parse(queriesRaw) : [];

  // Set initial language selector dropdown value
  document.getElementById('lang-select-dropdown').value = currentState.currentLanguage;

  // Set initial law system toggle radio
  const lawSystem = localStorage.getItem('ns_law_system') || 'BNS';
  if (lawSystem === 'IPC') {
    document.getElementById('law-system-ipc').checked = true;
  } else {
    document.getElementById('law-system-bns').checked = true;
  }

  // Initialize View & Modal states
  initModals();
  renderDisputesGrid();
  renderWizardCategoryList();
  initNoticeGenerator();
  renderGuidesAndChecklists();
  renderLawyers();
  updateLanguageUI();
  loadAdminCategoryData('deposit');
});

// Modal Manager
function initModals() {
  const dpdpModal = document.getElementById('dpdp-consent-modal');
  const disclaimerModal = document.getElementById('disclaimer-modal');

  if (!currentState.dpdpAccepted) {
    dpdpModal.classList.add('active');
  } else if (!currentState.disclaimerAccepted) {
    disclaimerModal.classList.add('active');
  }
}

function acceptDPDP() {
  currentState.dpdpAccepted = true;
  localStorage.setItem('ns_dpdp', 'true');
  document.getElementById('dpdp-consent-modal').classList.remove('active');
  
  // Directly trigger disclaimer after DPDP if not accepted yet
  if (!currentState.disclaimerAccepted) {
    document.getElementById('disclaimer-modal').classList.add('active');
  }
}

function acceptDisclaimer() {
  currentState.disclaimerAccepted = true;
  localStorage.setItem('ns_disclaimer', 'true');
  document.getElementById('disclaimer-modal').classList.remove('active');
}

// Language / Translation Manager
function changeLanguage(langCode) {
  currentState.currentLanguage = langCode;
  localStorage.setItem('ns_lang', langCode);
  updateLanguageUI();
}

function updateLanguageUI() {
  const lang = currentState.currentLanguage;
  const dict = translations[lang];

  // Update Static Texts
  document.getElementById('ui-appName').textContent = dict.appName;
  document.getElementById('ui-tagline').textContent = dict.tagline;
  document.getElementById('ui-navHome').textContent = dict.navHome;
  document.getElementById('ui-navClarifier').textContent = dict.navClarifier;
  document.getElementById('ui-navResources').textContent = dict.navResources;
  document.getElementById('ui-navGenerator').textContent = dict.navGenerator;
  document.getElementById('ui-navLawyers').textContent = dict.navLawyers;
  document.getElementById('ui-navAdmin').textContent = dict.navAdmin;

  // Header Title
  document.getElementById('hero-title').textContent = dict.tagline;
  document.getElementById('hero-desc').textContent = dict.disclaimerText;
  document.getElementById('ui-startWizardBtn').textContent = dict.startWizardBtn;
  document.getElementById('ui-learnMoreBtn').textContent = dict.navResources;
  document.getElementById('ui-selectCategory').textContent = dict.selectCategory;

  // Search input placeholders
  document.getElementById('dispute-search-input').placeholder = dict.searchPlaceholder;
  document.getElementById('lawyer-search-input').placeholder = dict.lawyerSearchPlaceholder;

  // Modals text update
  document.getElementById('ui-dpdpTitle').textContent = dict.dpdpTitle;
  document.getElementById('ui-dpdpText').textContent = dict.dpdpText;
  document.getElementById('ui-dpdpAccept').textContent = dict.dpdpAccept;

  document.getElementById('ui-disclaimerTitle').textContent = dict.disclaimerTitle;
  document.getElementById('ui-disclaimerText').textContent = dict.disclaimerText;
  document.getElementById('ui-disclaimerAccept').textContent = dict.disclaimerAccept;

  // Notice generator text update
  document.getElementById('ui-noticeFormTitle').textContent = dict.noticeFormTitle;
  document.getElementById('ui-noticePreviewTitle').textContent = dict.noticePreviewTitle;
  document.getElementById('ui-payToDownload').textContent = dict.payToDownload;

  // Checkout modal text update
  document.getElementById('ui-checkoutTitle').textContent = dict.checkoutTitle;
  document.getElementById('ui-checkoutSubtitle').textContent = dict.checkoutSubtitle;
  document.getElementById('ui-closeCheckout').textContent = dict.close;
  document.getElementById('ui-paymentSuccessHeader').textContent = dict.paymentSuccessHeader;
  document.getElementById('ui-paySuccessMsg').textContent = dict.paySuccessMsg;

  // Lawyer directory filters
  document.getElementById('ui-cityLabel').textContent = dict.cityLabel;
  document.getElementById('ui-specialtyLabel').textContent = dict.specialtyLabel;
  document.getElementById('ui-navLawyersTitle').textContent = dict.navLawyers;

  // Admin title translations
  document.getElementById('ui-navAdminTitle').textContent = dict.navAdminTitle;
  document.getElementById('ui-activeCriminalCode').textContent = dict.activeCriminalCode;
  document.getElementById('ui-saveConfig').textContent = dict.saveConfig;
  document.getElementById('ui-resetConfig').textContent = dict.resetConfig;

  // Get translation helper with fallback to English
  const getTranslation = (key, fallbackText) => {
    return (dict && dict[key]) || (translations['en'] && translations['en'][key]) || fallbackText;
  };

  // Add the newly added translations in updateLanguageUI
  document.getElementById('ui-yesBtn').textContent = dict.yes;
  document.getElementById('ui-noBtn').textContent = dict.no;
  document.getElementById('ui-backBtn').textContent = dict.back;
  document.getElementById('ui-nextBtn').textContent = dict.next;
  document.getElementById('ui-restartBtn').textContent = dict.restartBtn;
  document.getElementById('ui-generateNotice').textContent = dict.generateNotice;
  document.getElementById('ui-resultsTitle').textContent = dict.resultsTitle;
  document.getElementById('ui-liabilityLabel').textContent = dict.liabilityLabel;
  document.getElementById('ui-guidesTitle').textContent = dict.guidesTitle;
  document.getElementById('ui-checklistsTitle').textContent = dict.checklistsTitle;
  document.getElementById('ui-selectTemplateLabel').textContent = dict.selectTemplateLabel;
  document.getElementById('ui-selectCategoryPrompt').textContent = dict.selectCategoryPrompt;
  document.getElementById('ui-successClose').textContent = dict.close;

  // Translate Customer Care elements
  document.getElementById('ui-navSupport').textContent = getTranslation('navSupport', 'Customer Care');
  document.getElementById('ui-supportTitle').textContent = getTranslation('supportTitle', 'Customer Care & Helpdesk');
  document.getElementById('ui-supportDesc').textContent = getTranslation('supportDesc', 'Have a query or platform issue? Upload it here.');
  document.getElementById('ui-submitQueryBtn').textContent = getTranslation('submitQueryBtn', 'Submit & Upload Query');
  document.getElementById('ui-issueTitleLabel').textContent = getTranslation('issueTitleLabel', 'Issue / Query Title');
  document.getElementById('ui-issueDescLabel').textContent = getTranslation('issueDescLabel', 'Describe your Issue or Dispute Details');
  document.getElementById('ui-issueCategoryLabel').textContent = getTranslation('issueCategoryLabel', 'Dispute / Help Category');
  document.getElementById('ui-selectCategoryOption').textContent = getTranslation('selectCategoryOption', 'Select Category...');
  document.getElementById('ui-contactSupportTitle').textContent = getTranslation('contactSupportTitle', 'Contact Support Helpline');
  document.getElementById('ui-supportPhone').textContent = getTranslation('supportPhone', '+91 1800-555-NYAY (6929)');
  document.getElementById('ui-supportEmail').textContent = getTranslation('supportEmail', 'support@nyaysetu.gov.in');
  document.getElementById('ui-supportHours').textContent = getTranslation('supportHours', 'Hours: 9 AM - 6 PM (Mon-Sat)');
  document.getElementById('ui-ticketListTitle').textContent = getTranslation('ticketListTitle', 'Your Support Tickets & Queries');
  document.getElementById('ui-adminQueriesTitle').textContent = getTranslation('adminQueriesTitle', 'User Submitted Queries & Issues');
  document.getElementById('ui-uploadDisputeBtn').textContent = getTranslation('uploadDisputeBtn', 'Upload Dispute to Support');

  // Re-render components with translated details
  renderDisputesGrid();
  renderWizardCategoryList();
  renderGuidesAndChecklists();
  renderLawyers();
  updateWizardUI();
  updateNoticePreview();
}

// Simple Router
function navigate(viewId) {
  // Reset Wizard if leaving wizard view
  if (currentState.activeView === 'clarifier' && viewId !== 'clarifier') {
    restartWizard();
  }

  // Update navigation links
  document.querySelectorAll('nav .nav-link').forEach(link => {
    link.classList.remove('active');
    
    let matched = false;
    if (viewId === 'home' && link.id === 'ui-navHome') matched = true;
    if (viewId === 'clarifier' && link.id === 'ui-navClarifier') matched = true;
    if (viewId === 'resources' && link.id === 'ui-navResources') matched = true;
    if (viewId === 'generator' && link.id === 'ui-navGenerator') matched = true;
    if (viewId === 'lawyers' && link.id === 'ui-navLawyers') matched = true;
    if (viewId === 'support' && link.id === 'ui-navSupport') matched = true;
    if (viewId === 'admin' && link.id === 'ui-navAdmin') matched = true;
    
    if (matched) {
      link.classList.add('active');
    }
  });

  // Switch Active Views
  document.querySelectorAll('.view').forEach(view => {
    view.classList.remove('active');
  });

  const nextView = document.getElementById('view-' + viewId);
  if (nextView) {
    nextView.classList.add('active');
    currentState.activeView = viewId;
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    // Render support/admin lists when activated
    if (viewId === 'support') {
      renderSupportTickets();
    }
    if (viewId === 'admin') {
      renderAdminQueries();
    }
  }
}

// Render Disputes on Home Grid
function renderDisputesGrid() {
  const container = document.getElementById('disputes-cards-container');
  const lang = currentState.currentLanguage;
  
  let html = '';
  disputesData.forEach(dispute => {
    html += `
      <div class="category-card" onclick="startDispute('${dispute.id}')">
        <span class="category-icon">${dispute.icon}</span>
        <h3>${dispute.name[lang]}</h3>
        <p>${dispute.description[lang]}</p>
      </div>
    `;
  });
  container.innerHTML = html;
}

// Filter dispute cards via Search Bar on Home
function filterHomeDisputes() {
  const query = document.getElementById('dispute-search-input').value.toLowerCase();
  const cards = document.querySelectorAll('#disputes-cards-container .category-card');
  const lang = currentState.currentLanguage;

  disputesData.forEach((dispute, index) => {
    const card = cards[index];
    const nameMatch = dispute.name[lang].toLowerCase().includes(query);
    const descMatch = dispute.description[lang].toLowerCase().includes(query);
    
    if (nameMatch || descMatch) {
      card.style.display = 'block';
    } else {
      card.style.display = 'none';
    }
  });
}

// Dispute Wizard Category Selection Render
function renderWizardCategoryList() {
  const container = document.getElementById('wizard-categories-list');
  const lang = currentState.currentLanguage;
  let html = '';
  
  disputesData.forEach(dispute => {
    html += `
      <button class="option-btn" onclick="startDispute('${dispute.id}')">
        ${dispute.icon} ${dispute.name[lang]}
      </button>
    `;
  });
  container.innerHTML = html;
}

// Start Diagnostic Wizard for specific category
function startDispute(categoryId) {
  navigate('clarifier');
  const dispute = disputesData.find(d => d.id === categoryId);
  if (!dispute) return;

  currentState.activeCategory = dispute;
  currentState.currentQuestionIndex = 0;
  currentState.answers = {};

  // Setup Wizard UI state
  document.getElementById('selector-card').style.display = 'none';
  document.getElementById('question-card').style.display = 'block';
  document.getElementById('results-card').style.display = 'none';
  document.getElementById('wizard-nav-buttons').style.display = 'flex';

  updateWizardUI();
}

// Update wizard question, counters, progress bar
function updateWizardUI() {
  if (!currentState.activeCategory) {
    document.getElementById('selector-card').style.display = 'block';
    document.getElementById('question-card').style.display = 'none';
    document.getElementById('results-card').style.display = 'none';
    document.getElementById('wizard-nav-buttons').style.display = 'none';
    document.getElementById('wizard-category-name').textContent = translations[currentState.currentLanguage].navClarifier;
    document.getElementById('step-counter').textContent = '';
    document.getElementById('wizard-progress').style.width = '0%';
    return;
  }

  const dispute = currentState.activeCategory;
  const lang = currentState.currentLanguage;
  const qCount = dispute.questions.length;
  
  // Set headers
  document.getElementById('wizard-category-name').textContent = dispute.name[lang];
  document.getElementById('step-counter').textContent = `${translations[lang].step} ${currentState.currentQuestionIndex + 1} ${translations[lang].of} ${qCount}`;
  
  // Progress Bar
  const progressPercent = ((currentState.currentQuestionIndex) / qCount) * 100;
  document.getElementById('wizard-progress').style.width = `${progressPercent}%`;

  // Render active question text
  const currentQuestion = dispute.questions[currentState.currentQuestionIndex];
  document.getElementById('question-text').textContent = currentQuestion.text[lang];

  // Options states
  document.querySelectorAll('#question-card .option-btn').forEach(btn => {
    btn.classList.remove('active');
  });

  const prevAnswer = currentState.answers[currentQuestion.id];
  if (prevAnswer === 'yes') {
    document.getElementById('ui-yesBtn').classList.add('active');
  } else if (prevAnswer === 'no') {
    document.getElementById('ui-noBtn').classList.add('active');
  }
}

// Answer Selection handling
function selectAnswer(ans) {
  const currentQuestion = currentState.activeCategory.questions[currentState.currentQuestionIndex];
  currentState.answers[currentQuestion.id] = ans;

  // Add visual active state
  document.getElementById('ui-yesBtn').classList.remove('active');
  document.getElementById('ui-noBtn').classList.remove('active');
  document.getElementById(`ui-${ans}Btn`).classList.add('active');

  // Automatically advance after a brief visual delay for smooth feel
  setTimeout(() => {
    nextQuestion();
  }, 250);
}

// Wizard Next Navigation
function nextQuestion() {
  const currentQuestion = currentState.activeCategory.questions[currentState.currentQuestionIndex];
  if (!currentState.answers[currentQuestion.id]) {
    alert("Please select an option to proceed.");
    return;
  }

  currentState.currentQuestionIndex++;

  if (currentState.currentQuestionIndex < currentState.activeCategory.questions.length) {
    updateWizardUI();
  } else {
    showResults();
  }
}

// Wizard Back Navigation
function previousQuestion() {
  if (currentState.currentQuestionIndex > 0) {
    currentState.currentQuestionIndex--;
    updateWizardUI();
  } else {
    // Reset back to category selection
    restartWizard();
  }
}

// Reset / Start Over Wizard
function restartWizard() {
  currentState.activeCategory = null;
  currentState.currentQuestionIndex = -1;
  currentState.answers = {};
  updateWizardUI();
}

// Custom law details evaluator based on admin adjustments
function getLawsForCategory(category) {
  const lang = currentState.currentLanguage;
  const customLawsRaw = localStorage.getItem('ns_custom_laws');
  
  if (customLawsRaw) {
    const customLaws = JSON.parse(customLawsRaw);
    if (customLaws[category.id]) {
      const custom = customLaws[category.id];
      return [
        {
          act: { en: custom.act, hi: custom.act, bn: custom.act, te: custom.act, mr: custom.act, ta: custom.act, kn: custom.act },
          section: custom.section,
          details: { en: custom.details, hi: custom.details, bn: custom.details, te: custom.details, mr: custom.details, ta: custom.details, kn: custom.details }
        }
      ];
    }
  }

  const result = category.evaluate(currentState.answers);
  return result.laws;
}

// Evaluate & Display results screen
function showResults() {
  const dispute = currentState.activeCategory;
  const lang = currentState.currentLanguage;
  const result = dispute.evaluate(currentState.answers);

  // Set Progress Bar to 100%
  document.getElementById('wizard-progress').style.width = '100%';
  document.getElementById('step-counter').textContent = 'Completed';

  // Toggle card displays
  document.getElementById('question-card').style.display = 'none';
  document.getElementById('wizard-nav-buttons').style.display = 'none';
  document.getElementById('results-card').style.display = 'block';

  // Animate Gauge Meter
  const pct = result.faultPercentage;
  document.getElementById('results-percentage').textContent = `${pct}%`;
  
  // Calculate SVG circular stroke
  const circle = document.getElementById('results-gauge');
  const circumference = 565; // circumference of r=90 circle (2 * PI * 90)
  const offset = circumference - (pct / 100) * circumference;
  circle.style.strokeDashoffset = offset;

  // Color code gauge based on severity
  if (pct < 30) {
    circle.style.stroke = 'var(--secondary)'; // Low - Green
    document.getElementById('results-status').textContent = translations[lang].liabLow;
    document.getElementById('results-status').style.color = 'var(--secondary)';
  } else if (pct <= 60) {
    circle.style.stroke = 'var(--accent)'; // Mid - Amber
    document.getElementById('results-status').textContent = translations[lang].liabMed;
    document.getElementById('results-status').style.color = 'var(--accent)';
  } else {
    circle.style.stroke = 'coral'; // High - Red
    document.getElementById('results-status').textContent = translations[lang].liabHigh;
    document.getElementById('results-status').style.color = 'coral';
  }

  // Explanation and Rights List
  document.getElementById('results-explanation').textContent = result.faultExplanation[lang];

  let rightsHtml = '';
  result.rights.forEach(right => {
    rightsHtml += `<li>${right[lang]}</li>`;
  });
  document.getElementById('results-rights-list').innerHTML = rightsHtml;

  // Relevant Law Sections (Dynamic Admin Override Check)
  const categoryLaws = getLawsForCategory(dispute);
  let lawsHtml = '';
  categoryLaws.forEach(law => {
    lawsHtml += `
      <div class="law-card">
        <span class="law-badge">${law.section}</span>
        <h4>${law.act[lang]}</h4>
        <p>${law.details[lang]}</p>
      </div>
    `;
  });
  document.getElementById('results-laws-grid').innerHTML = lawsHtml;
}

// Redirect Wizard Result straight into the Legal Document notice generator
function proceedToNoticeGenerator() {
  const catId = currentState.activeCategory.id;
  navigate('generator');
  
  const select = document.getElementById('template-select-dropdown');
  if (resourcesData.templates[catId]) {
    select.value = catId;
    loadNoticeFields(catId);
  } else {
    select.value = 'deposit';
    loadNoticeFields('deposit');
  }
}

// Resource Hub (Guides & Checklists) Renderer
function renderGuidesAndChecklists() {
  const lang = currentState.currentLanguage;

  // Guides
  const guidesContainer = document.getElementById('guides-container');
  let guidesHtml = '';
  resourcesData.guides.forEach(guide => {
    let stepsHtml = '';
    guide.steps[lang].forEach((step, idx) => {
      stepsHtml += `
        <div class="guide-step">
          <span class="step-number">${idx + 1}</span>
          <span class="step-text">${step}</span>
        </div>
      `;
    });

    guidesHtml += `
      <div class="guide-card">
        <h3>${guide.title[lang]}</h3>
        <div class="guide-steps">${stepsHtml}</div>
      </div>
    `;
  });
  guidesContainer.innerHTML = guidesHtml;

  // Checklists
  const checklistsContainer = document.getElementById('checklists-container');
  let checklistsHtml = '';
  for (let key in resourcesData.checklists) {
    const list = resourcesData.checklists[key];
    let rowsHtml = '';
    list.items[lang].forEach((item, idx) => {
      rowsHtml += `
        <tr>
          <td class="check-cell"><input type="checkbox" id="chk-${key}-${idx}"></td>
          <td>${item}</td>
        </tr>
      `;
    });

    // Check if the matching title is translated
    const disputeMatch = disputesData.find(d => d.id === key);
    const resolvedTitle = list.title[lang] || (disputeMatch ? disputeMatch.name[lang] + " Checklist" : "Evidence Checklist");

    checklistsHtml += `
      <div class="checklist-card">
        <h3>${resolvedTitle}</h3>
        <table class="checklist-table">
          <thead>
            <tr>
              <th class="check-cell">Gathered</th>
              <th>Document / Evidence Type</th>
            </tr>
          </thead>
          <tbody>
            ${rowsHtml}
          </tbody>
        </table>
      </div>
    `;
  }
  checklistsContainer.innerHTML = checklistsHtml;
}

// Notice Template Generator Renderer
function initNoticeGenerator() {
  const select = document.getElementById('template-select-dropdown');
  let html = '';
  for (let id in resourcesData.templates) {
    html += `<option value="${id}">${resourcesData.templates[id].title}</option>`;
  }
  select.innerHTML = html;
  loadNoticeFields(select.value);
}

function loadNoticeFields(templateId) {
  currentState.activeNoticeTemplate = templateId;
  const template = resourcesData.templates[templateId];
  const container = document.getElementById('notice-inputs-container');
  
  let html = '';
  template.fields.forEach(field => {
    html += `
      <div class="form-group">
        <label for="f-${field.id}">${field.label}</label>
        <input type="text" id="f-${field.id}" placeholder="${field.placeholder}" onkeyup="updateNoticePreview()">
      </div>
    `;
  });
  container.innerHTML = html;
  
  // Pre-fill some default metadata from Wizard answers if they exist
  setTimeout(() => {
    prefillNoticeFields();
    updateNoticePreview();
  }, 50);
}

function prefillNoticeFields() {
  const tempId = currentState.activeNoticeTemplate;
  
  if (currentState.activeCategory && currentState.activeCategory.id === tempId) {
    if (tempId === 'deposit') {
      const depAmt = document.getElementById('f-depositAmount');
      if (depAmt) depAmt.value = "50000";
      
      const vacDate = document.getElementById('f-vacateDate');
      if (vacDate) {
        const d = new Date();
        d.setDate(d.getDate() - 30);
        vacDate.value = d.toISOString().split('T')[0];
      }
    } else if (tempId === 'eviction') {
      const unpaid = document.getElementById('f-unpaidMonths');
      if (unpaid) unpaid.value = "3";
      
      const rent = document.getElementById('f-monthlyRent');
      if (rent) rent.value = "20000";

      const total = document.getElementById('f-totalArrears');
      if (total) total.value = "60000";
    } else if (tempId === 'accident') {
      const dmg = document.getElementById('f-damageAmount');
      if (dmg) dmg.value = "25000";
    }
  }
}

function updateNoticePreview() {
  const tempId = currentState.activeNoticeTemplate;
  const template = resourcesData.templates[tempId];
  if (!template) return;

  const fields = {};
  template.fields.forEach(field => {
    const el = document.getElementById(`f-${field.id}`);
    fields[field.id] = el ? el.value : '';
  });

  const generatedText = template.generateText(fields);
  document.getElementById('notice-paper-preview').innerText = generatedText;
}

// Simulate Payment Process for notices
function openCheckout() {
  // Validate basic inputs
  const template = resourcesData.templates[currentState.activeNoticeTemplate];
  let firstEmpty = null;
  template.fields.forEach(field => {
    const el = document.getElementById(`f-${field.id}`);
    if (el && !el.value.trim()) {
      firstEmpty = field.label;
    }
  });

  if (firstEmpty) {
    alert(`Please fill in the "${firstEmpty}" field before proceeding to checkout.`);
    return;
  }

  document.getElementById('checkout-modal').classList.add('active');
}

function closeCheckout() {
  document.getElementById('checkout-modal').classList.remove('active');
}

function simulatePayment(method) {
  closeCheckout();
  document.getElementById('success-modal').classList.add('active');
}

function closeSuccessModal() {
  document.getElementById('success-modal').classList.remove('active');
  triggerNoticeDownload();
}

function triggerNoticeDownload() {
  const tempId = currentState.activeNoticeTemplate;
  const template = resourcesData.templates[tempId];
  const fields = {};
  template.fields.forEach(field => {
    const el = document.getElementById(`f-${field.id}`);
    fields[field.id] = el ? el.value : '';
  });

  const text = template.generateText(fields);
  const blob = new Blob([text], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `NyaySetu_Demand_Notice_${tempId.toUpperCase()}.txt`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// Lawyer Directory Render & Filter
function renderLawyers() {
  const container = document.getElementById('lawyers-list-container');
  const lang = currentState.currentLanguage;
  const dict = translations[lang];

  let html = '';
  lawyersData.forEach((lawyer, index) => {
    let stars = '★'.repeat(Math.floor(lawyer.rating)) + (lawyer.rating % 1 >= 0.5 ? '½' : '');
    
    const specialtyBadges = lawyer.specialties.map(specId => {
      const match = disputesData.find(d => d.id === specId);
      return match ? `<span class="lawyer-badge">${match.name[lang]}</span>` : '';
    }).join(' ');

    html += `
      <div class="lawyer-card" data-index="${index}">
        <div class="lawyer-profile">
          <div class="lawyer-avatar">${lawyer.photo}</div>
          <div class="lawyer-info">
            <span class="lawyer-name">${lawyer.name}</span>
            <span class="lawyer-bar">Bar Council No: ${lawyer.barCouncilNo}</span>
            <div class="rating-stars">${stars} (${lawyer.rating})</div>
          </div>
        </div>

        <div class="lawyer-stats">
          <div class="stat-item">
            <span class="stat-label">${dict.experience}</span>
            <span class="stat-value">${lawyer.experience} Years</span>
          </div>
          <div class="stat-item">
            <span class="stat-label">${dict.fees}</span>
            <span class="stat-value">₹${lawyer.consultationFee}</span>
          </div>
          <div class="stat-item" style="grid-column: 1 / -1; margin-top: 6px;">
            <span class="stat-label">${dict.languages}</span>
            <span class="stat-value">${lawyer.languages.join(', ')}</span>
          </div>
          <div class="stat-item" style="grid-column: 1 / -1; margin-top: 6px;">
            <span class="stat-label">City</span>
            <span class="stat-value">${lawyer.city}</span>
          </div>
        </div>

        <div class="lawyer-badges">
          ${specialtyBadges}
        </div>

        <div class="lawyer-actions">
          <button class="btn-primary" onclick="bookLawyer('${lawyer.name}')">${dict.bookConsultation}</button>
        </div>
      </div>
    `;
  });
  container.innerHTML = html;
}

// Filter lawyers based on specialty, city, search queries
function filterLawyers() {
  const city = document.getElementById('lawyer-city-filter').value;
  const specialty = document.getElementById('lawyer-specialty-filter').value;
  const query = document.getElementById('lawyer-search-input').value.toLowerCase();
  
  const cards = document.querySelectorAll('#lawyers-list-container .lawyer-card');

  lawyersData.forEach((lawyer, idx) => {
    const card = cards[idx];
    
    const cityMatch = !city || lawyer.city === city;
    const specialtyMatch = !specialty || lawyer.specialties.includes(specialty);
    const searchMatch = !query || 
      lawyer.name.toLowerCase().includes(query) || 
      lawyer.languages.join(' ').toLowerCase().includes(query) ||
      lawyer.city.toLowerCase().includes(query);

    if (cityMatch && specialtyMatch && searchMatch) {
      card.style.display = 'flex';
    } else {
      card.style.display = 'none';
    }
  });
}

function bookLawyer(lawyerName) {
  alert(`Booking request submitted for ${lawyerName}. A verification code has been simulated for your local booking. The lawyer's office will reach out within 24 hours. (No actual charge has been made - simulated lead fee ₹0)`);
}

// Admin Panel Logic (Legal Update Mechanism)
function toggleLawSystem(system) {
  localStorage.setItem('ns_law_system', system);
  
  // Show localized confirmation alert
  const alertText = translations[currentState.currentLanguage].configSavedAlert;
  alert(alertText);
  
  // Force update
  updateLanguageUI();
}

function loadAdminCategoryData(catId) {
  const customLawsRaw = localStorage.getItem('ns_custom_laws');
  let custom = null;
  if (customLawsRaw) {
    const customLaws = JSON.parse(customLawsRaw);
    custom = customLaws[catId];
  }

  if (custom) {
    document.getElementById('admin-law-act').value = custom.act;
    document.getElementById('admin-law-section').value = custom.section;
    document.getElementById('admin-law-details').value = custom.details;
  } else {
    const dispute = disputesData.find(d => d.id === catId);
    if (dispute) {
      const mockAnswers = {};
      dispute.questions.forEach(q => mockAnswers[q.id] = 'yes');
      const defaultLaws = dispute.evaluate(mockAnswers).laws;
      
      if (defaultLaws && defaultLaws.length > 0) {
        const law = defaultLaws[defaultLaws.length - 1];
        document.getElementById('admin-law-act').value = law.act.en;
        document.getElementById('admin-law-section').value = law.section;
        document.getElementById('admin-law-details').value = law.details.en;
      } else {
        document.getElementById('admin-law-act').value = '';
        document.getElementById('admin-law-section').value = '';
        document.getElementById('admin-law-details').value = '';
      }
    }
  }
}

function saveAdminChanges() {
  const catId = document.getElementById('admin-category-select').value;
  const act = document.getElementById('admin-law-act').value.trim();
  const section = document.getElementById('admin-law-section').value.trim();
  const details = document.getElementById('admin-law-details').value.trim();

  if (!act || !section || !details) {
    alert("Please fill in all inputs before saving.");
    return;
  }

  const customLawsRaw = localStorage.getItem('ns_custom_laws');
  const customLaws = customLawsRaw ? JSON.parse(customLawsRaw) : {};
  
  customLaws[catId] = { act, section, details };
  localStorage.setItem('ns_custom_laws', JSON.stringify(customLaws));

  const alertText = translations[currentState.currentLanguage].configSavedAlert;
  alert(alertText);
  updateLanguageUI();
}

function resetAdminDefaults() {
  localStorage.removeItem('ns_custom_laws');
  localStorage.setItem('ns_law_system', 'BNS');
  document.getElementById('law-system-bns').checked = true;
  document.getElementById('law-system-ipc').checked = false;
  
  loadAdminCategoryData(document.getElementById('admin-category-select').value);
  
  const alertText = translations[currentState.currentLanguage].configResetAlert;
  alert(alertText);
  updateLanguageUI();
}

// ==========================================
// Customer Care & Query Upload Logic
// ==========================================

function submitSupportQuery(event) {
  event.preventDefault();
  
  const name = document.getElementById('support-query-name').value.trim();
  const contact = document.getElementById('support-query-contact').value.trim();
  const category = document.getElementById('support-query-category').value;
  const title = document.getElementById('support-query-title').value.trim();
  const desc = document.getElementById('support-query-desc').value.trim();
  const fileInput = document.getElementById('support-query-file');
  
  if (!category || !title || !desc) {
    alert("Please fill in all required fields.");
    return;
  }
  
  let fileName = null;
  if (fileInput.files && fileInput.files.length > 0) {
    fileName = fileInput.files[0].name;
  }
  
  const newQuery = {
    id: 'NS-' + Math.floor(1000 + Math.random() * 9000),
    name: name,
    contact: contact,
    category: category,
    title: title,
    desc: desc,
    file: fileName,
    status: 'pending', // pending, resolved
    date: new Date().toLocaleString(),
    replies: []
  };
  
  currentState.queries.unshift(newQuery);
  localStorage.setItem('ns_queries', JSON.stringify(currentState.queries));
  
  // Reset Form
  document.getElementById('support-query-form').reset();
  
  // Render
  renderSupportTickets();
  
  const lang = currentState.currentLanguage;
  const successMsg = lang === 'hi' ? 'आपकी क्वेरी सफलतापूर्वक सबमिट कर दी गई है!' : (lang === 'bn' ? 'আপনার প্রশ্নটি সফলভাবে জমা দেওয়া হয়েছে!' : 'Your support query has been successfully submitted and uploaded!');
  alert(successMsg);
}

function renderSupportTickets() {
  const container = document.getElementById('support-tickets-list');
  if (!container) return;
  
  if (!currentState.queries || currentState.queries.length === 0) {
    container.innerHTML = `
      <div class="empty-tickets">
        <span style="font-size: 2.5rem; display: block; margin-bottom: 12px;">📬</span>
        <p>No support queries submitted yet. You can submit your issue or dispute query using the form on the left.</p>
      </div>
    `;
    return;
  }
  
  const lang = currentState.currentLanguage;
  const dict = translations[lang] || translations['en'];
  
  let html = '';
  currentState.queries.forEach(query => {
    let statusText = (dict && dict.statusPending) || 'Under Review';
    let badgeClass = 'badge-pending';
    
    if (query.status === 'resolved') {
      statusText = (dict && dict.statusResolved) || 'Resolved';
      badgeClass = 'badge-resolved';
    }
    
    let categoryLabel = query.category;
    if (query.category === 'deposit') categoryLabel = 'Rent Disputes';
    else if (query.category === 'accident') categoryLabel = 'Accident Claims';
    else if (query.category === 'consumer') categoryLabel = 'Consumer Court';
    else if (query.category === 'eviction') categoryLabel = 'Tenant Eviction';
    else if (query.category === 'general') categoryLabel = 'General Law Query';
    else if (query.category === 'technical') categoryLabel = 'Technical Issue';
    
    let repliesHtml = '';
    if (query.replies && query.replies.length > 0) {
      query.replies.forEach(reply => {
        repliesHtml += `
          <div class="ticket-reply">
            <div class="reply-header">⚖️ ${reply.author} (${reply.date})</div>
            <div class="reply-text">${reply.text}</div>
          </div>
        `;
      });
    }
    
    html += `
      <div class="ticket-item">
        <div class="ticket-header">
          <span class="ticket-id">${query.id}</span>
          <span class="ticket-badge ${badgeClass}">${statusText}</span>
        </div>
        <div class="ticket-title">${query.title}</div>
        <div class="ticket-desc">${query.desc}</div>
        <div style="font-size: 0.8rem; color: var(--text-muted); margin-bottom: 8px;">
          <strong>Category:</strong> ${categoryLabel}
          ${query.file ? ` | 📁 <span class="evidence-preview-tag">${query.file}</span>` : ''}
        </div>
        <div class="ticket-meta">
          <span>Submitted on: ${query.date}</span>
        </div>
        ${repliesHtml}
      </div>
    `;
  });
  
  container.innerHTML = html;
}

function uploadDisputeAsQuery() {
  const dispute = currentState.activeCategory;
  if (!dispute) {
    navigate('support');
    return;
  }
  
  const lang = currentState.currentLanguage;
  const categoryName = dispute.name[lang] || dispute.name['en'];
  
  // Calculate results if possible
  const result = dispute.evaluate(currentState.answers);
  const faultPercent = result ? result.liability : 0;
  
  // Pre-fill Support Form
  document.getElementById('support-query-category').value = dispute.id;
  document.getElementById('support-query-title').value = `Clarifier Assessment - ${categoryName}`;
  
  // Format description
  let desc = `Hi NyaySetu Customer Care,\n\nI ran the Dispute Clarifier wizard for ${categoryName}.\n\n`;
  desc += `Assessment Result: ${faultPercent}% Fault Rating (${result ? result.status[lang] : ''})\n\n`;
  desc += `Answers Provided:\n`;
  
  dispute.questions.forEach(q => {
    const ans = currentState.answers[q.id];
    if (ans) {
      desc += `- ${q.text[lang]}: ${ans === 'yes' ? 'Yes' : 'No'}\n`;
    }
  });
  
  document.getElementById('support-query-desc').value = desc;
  
  // Navigate to Support
  navigate('support');
  
  const noticeMsg = lang === 'hi' ? 'आपके विवाद का विवरण ग्राहक सहायता फॉर्म में भर दिया गया है!' : (lang === 'bn' ? 'আপনার বিরোধের বিবরণ সহায়তা ফর্মে পূরণ করা হয়েছে!' : 'Your dispute assessment details have been pre-filled in the support form! You can customize and submit it.');
  alert(noticeMsg);
}

function renderAdminQueries() {
  const container = document.getElementById('admin-queries-list');
  if (!container) return;
  
  if (!currentState.queries || currentState.queries.length === 0) {
    container.innerHTML = `<p style="color: var(--text-muted); text-align: center; padding: 20px 0;">No queries submitted by users yet.</p>`;
    return;
  }
  
  let html = '';
  currentState.queries.forEach(query => {
    let repliesHtml = '';
    if (query.replies && query.replies.length > 0) {
      query.replies.forEach(reply => {
        repliesHtml += `
          <div style="background: #edf2f7; padding: 10px; border-radius: 4px; margin-top: 8px; font-size: 0.85rem;">
            <strong>${reply.author} (${reply.date}):</strong> ${reply.text}
          </div>
        `;
      });
    }
    
    html += `
      <div class="admin-query-card">
        <div class="admin-query-header">
          <div>
            <strong style="color: var(--primary); font-size: 1.05rem;">${query.id}</strong> - <span style="font-size: 0.9rem; font-weight: 600;">${query.title}</span>
          </div>
          <span class="ticket-badge ${query.status === 'resolved' ? 'badge-resolved' : 'badge-pending'}">${query.status}</span>
        </div>
        <div style="font-size: 0.9rem; margin-bottom: 12px; white-space: pre-wrap;">${query.desc}</div>
        <div style="font-size: 0.8rem; color: var(--text-muted); margin-bottom: 12px; background: var(--bg-main); padding: 10px; border-radius: var(--radius-sm);">
          <strong>Submitted By:</strong> ${query.name || 'Anonymous'} (${query.contact || 'No contact provided'})<br>
          <strong>Category:</strong> ${query.category} | <strong>Date:</strong> ${query.date}
          ${query.file ? `<br>📁 <strong>Attached Evidence:</strong> ${query.file}` : ''}
        </div>
        
        ${repliesHtml}
        
        <div class="admin-reply-box">
          <label style="font-size: 0.85rem; font-weight: 600; margin-bottom: 4px;">Write Admin Response / Reply</label>
          <textarea id="admin-reply-${query.id}" rows="3" class="admin-reply-input" placeholder="Type your response to user..."></textarea>
          <button class="btn-primary" style="align-self: flex-start; padding: 8px 16px; font-size: 0.85rem;" onclick="sendAdminResponse('${query.id}')">Send Response & Resolve</button>
        </div>
      </div>
    `;
  });
  
  container.innerHTML = html;
}

function sendAdminResponse(queryId) {
  const replyInput = document.getElementById(`admin-reply-${queryId}`);
  if (!replyInput) return;
  
  const text = replyInput.value.trim();
  if (!text) {
    alert("Please enter a response reply before sending.");
    return;
  }
  
  const queryIndex = currentState.queries.findIndex(q => q.id === queryId);
  if (queryIndex === -1) return;
  
  currentState.queries[queryIndex].replies.push({
    author: 'NyaySetu Support Admin',
    date: new Date().toLocaleString(),
    text: text
  });
  
  currentState.queries[queryIndex].status = 'resolved';
  localStorage.setItem('ns_queries', JSON.stringify(currentState.queries));
  
  alert("Response successfully saved and ticket resolved!");
  renderAdminQueries();
}
