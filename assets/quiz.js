/* Office Move-In Plan quiz. Customer-facing copy follows the Marcus-approved brief. */
(function () {
  'use strict';

  var CALENDLY_BASE = 'https://calendly.com/interioravenue/15-minute-office-budget-call';
  var DEFAULT_LEASE_TERM = '60-month term';

  // Quiz leads go to the spacesbyai.com CRM for review. The quiz still
  // shows the plan if this hook is unset or the POST fails.
  window.EASY_SPACES_QUIZ_CRM = window.EASY_SPACES_QUIZ_CRM || {
    endpoint: 'https://spacesbyai.com/api/leads/quiz',
    headers: { 'Content-Type': 'application/json' }
  };

  var COPY = {
    openingHook: 'You rent your office. You should rent your furniture.',
    openingSubhead: 'Get your Office Move-In Plan.',
    openingSupport: 'Answer a few quick questions. See your timeline, your furniture path, and your budget range.',
    startButton: 'Start my plan',
    contactIntro: 'Your Office Move-In Plan is ready. Where should we send it?',
    contactNote: "We'll send your Office Move-In Plan here and use it if you book a call.",
    contactButton: 'See my Office Move-In Plan',
    proof: "I've personally fulfilled more than 1,833 desks and more than 26,923 chairs.",
    signature: "You shouldn't have to choose between a great office and healthy cash flow.",
    timingClose: "Once your space is set, you're move-in ready in 2 to 4 weeks.",
    tightTimeline: "Your timeline is tight. Let's map it on a quick call.",
    needsSpace: 'Work with a licensed tenant rep. The landlord typically pays the tenant rep fee as part of property expenses.',
    renewalNotice: 'Phoenix renewal notice windows typically run 6 to 18 months. Check your lease for your date.',
    stayingOrMoving: "Staying or moving, we'll map your next steps on the consult.",
    purchasePath: 'You pay once and own the furniture.',
    rtoPath: 'Rent-to-own from $349/mo on a 60-month term for a $20,000 order.',
    rtoKeep: 'You keep the furniture.',
    subPath: 'Subscription from $379/mo on a 60-month term, $0 upfront.',
    subTerms: 'Terms from 24 to 60 months. Longer terms mean a lower monthly price.',
    subReturn: 'Subscription furniture is taken back at lease end at no charge.',
    budgetGuide: 'A planning guide, not a quote.',
    budgetUnknown: "We'll size your budget on the consult.",
    layoutConsult: 'The layout gets worked out on the consult.',
    bookCta: 'Book your 15-minute consult',
    bookLine: 'Bring your lease date and square footage.',
    nurtureLine: "Your plan is saved. We'll send a few short emails to help you plan.",
    nurtureLink: '15-Minute Office Budget Call',
    q6Branch: 'Do you want to own it at the end, or rent?'
  };

  var QUESTIONS = {
    q1: {
      id: 'q1',
      hook: 'Every good office plan starts with where you are.',
      text: 'Where are you today?',
      transitionIn: "Let's start with where you are today.",
      choices: [
        { value: 'has_space', label: 'Already have an office space' },
        { value: 'needs_space', label: 'Need an office space' }
      ]
    },
    q2: {
      id: 'q2',
      hook: 'Your move-in date sets the whole plan.',
      text: 'When do you need to be in your office?',
      transitionIn: 'Good. Next, your timing.',
      choices: [
        { value: 'lt_3', label: 'Under 3 months' },
        { value: '3_6', label: '3 to 6 months' },
        { value: '6_12', label: '6 to 12 months' },
        { value: '12_plus', label: '12+ months' }
      ]
    },
    q3: {
      id: 'q3',
      hook: 'Your lease date tells you when to decide.',
      text: 'When does your current lease end?',
      transitionIn: 'Next, your lease.',
      choices: [
        { value: 'lt_6', label: 'Under 6 months' },
        { value: '6_18', label: '6 to 18 months' },
        { value: '18_plus', label: '18+ months' },
        { value: 'unknown', label: "I don't know" }
      ]
    },
    q4: {
      id: 'q4',
      hook: 'Your square footage sets your furniture budget.',
      text: 'About how big is the space?',
      choices: [
        { value: 'lt_1000', label: 'Under 1,000 sq ft' },
        { value: '1000_2500', label: '1,000 to 2,500 sq ft' },
        { value: '2500_5000', label: '2,500 to 5,000 sq ft' },
        { value: '5000_10000', label: '5,000 to 10,000 sq ft' },
        { value: '10000_20000', label: '10,000 to 20,000 sq ft' },
        { value: 'over_20000', label: 'Over 20,000 sq ft' },
        { value: 'not_sure', label: 'Not sure' }
      ]
    },
    q5: {
      id: 'q5',
      hook: 'Tell us what your team needs on day one.',
      text: 'Which areas do you need furnished?',
      transitionIn: 'Next, which parts of the office you need furnished.',
      multi: true,
      choices: [
        { value: 'workstations', label: 'Workstations' },
        { value: 'private', label: 'Private offices' },
        { value: 'conference', label: 'Conference room' },
        { value: 'reception', label: 'Reception' },
        { value: 'break', label: 'Break room' },
        { value: 'not_sure', label: 'Not sure yet' }
      ]
    },
    q6: {
      id: 'q6',
      hook: 'There is more than one way to pay for an office.',
      text: 'How would you prefer to buy your office furniture?',
      transitionIn: "Next, how you'd like to pay for it.",
      choices: [
        { value: 'purchase', label: 'Purchase, one-time payment' },
        { value: 'monthly', label: 'Monthly payments, flexible rental or rent-to-own options' },
        { value: 'not_sure', label: 'Not sure yet, help me explore my options' }
      ],
      branchChoices: [
        { value: 'own_end', label: 'Own it at the end' },
        { value: 'rent', label: 'Rent' },
        { value: 'not_sure', label: 'Not sure' }
      ]
    },
    q7: {
      id: 'q7',
      hook: 'Name the worry. We\'ll plan around it.',
      text: "What's your biggest worry about your office plan?",
      transitionIn: 'Almost done. Two quick questions about your planning.',
      choices: [
        { value: 'upfront_cost', label: 'Upfront cost' },
        { value: 'timing', label: 'Timing' },
        { value: 'space', label: 'Finding the right space' },
        { value: 'furniture', label: 'Picking the furniture' },
        { value: 'lease_terms', label: 'Lease terms' },
        { value: 'not_sure', label: 'Not sure' }
      ]
    },
    q8: {
      id: 'q8',
      hook: 'Tell us how soon you want to talk.',
      text: 'Where are you in your planning?',
      transitionIn: 'Last one.',
      choices: [
        { value: 'researching', label: 'Just researching' },
        { value: 'comparing', label: 'Comparing options' },
        { value: 'ready', label: 'Ready to talk soon' }
      ]
    }
  };

  var LABELS = {
    situation: {
      has_space: 'Already have an office space',
      needs_space: 'Need an office space'
    },
    need_by: {
      lt_3: 'Under 3 months',
      '3_6': '3 to 6 months',
      '6_12': '6 to 12 months',
      '12_plus': '12+ months'
    },
    lease_end_window: {
      lt_6: 'Under 6 months',
      '6_18': '6 to 18 months',
      '18_plus': '18+ months',
      unknown: "I don't know"
    },
    sf_range: {
      lt_1000: 'Under 1,000 sq ft',
      '1000_2500': '1,000 to 2,500 sq ft',
      '2500_5000': '2,500 to 5,000 sq ft',
      '5000_10000': '5,000 to 10,000 sq ft',
      '10000_20000': '10,000 to 20,000 sq ft',
      over_20000: 'Over 20,000 sq ft',
      not_sure: 'Not sure'
    },
    areas: {
      workstations: 'Workstations',
      private: 'Private offices',
      conference: 'Conference room',
      reception: 'Reception',
      break: 'Break room',
      not_sure: 'Not sure yet'
    },
    worry: {
      upfront_cost: 'Upfront cost',
      timing: 'Timing',
      space: 'Finding the right space',
      furniture: 'Picking the furniture',
      lease_terms: 'Lease terms',
      not_sure: 'Not sure'
    }
  };

  var SF_A4 = {
    lt_1000: 'Under 1,000 sf',
    '1000_2500': '1,000 to 2,500 sf',
    '2500_5000': '2,500 to 5,000 sf',
    '5000_10000': '5,000 to 10,000 sf',
    '10000_20000': '10,000 to 20,000 sf',
    over_20000: 'Over 20,000 sf',
    not_sure: 'Not sure'
  };

  var BUDGET = {
    lt_1000: 'For under 1,000 sf, plan for a furniture budget of up to $20,000.',
    '1000_2500': 'For 1,000 to 2,500 sf, plan for a furniture budget of up to $20,000 to $50,000.',
    '2500_5000': 'For 2,500 to 5,000 sf, plan for a furniture budget of up to $50,000 to $100,000.',
    '5000_10000': 'For 5,000 to 10,000 sf, plan for a furniture budget of up to $100,000 to $200,000.',
    '10000_20000': 'For 10,000 to 20,000 sf, plan for a furniture budget of up to $200,000 to $400,000.',
    over_20000: 'For over 20,000 sf, plan for a furniture budget of $400,000 and up.',
    not_sure: COPY.budgetUnknown
  };

  var TIMELINE = {
    lt_3: [
      COPY.tightTimeline,
      'Confirm the space and the furniture path now.',
      'Lock the layout and place the furniture order.',
      COPY.timingClose
    ],
    '3_6': [
      'Start the space and furniture path in the next few weeks.',
      'Confirm the layout before the move-in window tightens.',
      'Place the furniture order with time to spare.',
      COPY.timingClose
    ],
    '6_12': [
      'You have time to plan the space and the furniture path.',
      'Check lease dates and notice windows if you already have a space.',
      'Line up layout and budget before you need to decide.',
      COPY.timingClose
    ],
    '12_plus': [
      'Use this window to plan without rushing.',
      'Track the lease date and notice window if you already have a space.',
      'Revisit the furniture path and budget as the move-in date gets closer.',
      COPY.timingClose
    ]
  };

  var state = {
    screen: 'opening',
    history: [],
    answers: {
      situation: '',
      need_by: '',
      lease_end_window: '',
      sf_range: '',
      areas_needed: [],
      buy_preference: '',
      own_or_rent: '',
      biggest_worry: '',
      readiness: ''
    },
    contact: { first_name: '', email: '', phone: '', company: '' },
    started: false
  };

  function track(name, params) {
    if (typeof gtag === 'function') gtag('event', name, params || {});
  }

  function visibleQuestionIds() {
    var ids = ['q1', 'q2'];
    if (state.answers.situation === 'has_space') ids.push('q3');
    ids.push('q4', 'q5', 'q6', 'q7', 'q8');
    return ids;
  }

  function furniturePath(answers) {
    answers = answers || state.answers;
    if (answers.buy_preference === 'purchase') return 'purchase';
    if (answers.own_or_rent === 'own_end') return 'rent_to_own';
    if (answers.buy_preference === 'monthly' || answers.buy_preference === 'not_sure') return 'subscription';
    return '';
  }

  function leadSegment(answers) {
    answers = answers || state.answers;
    if (answers.readiness === 'researching' && (answers.need_by === '6_12' || answers.need_by === '12_plus')) {
      return 'nurture';
    }
    if (answers.readiness === 'ready' || answers.need_by === 'lt_3') return 'hot';
    return 'warm';
  }

  function tagsFor(answers) {
    answers = answers || state.answers;
    var tags = [];
    if (answers.situation === 'has_space') tags.push('Has space');
    if (answers.situation === 'needs_space') tags.push('Needs space');
    if (answers.lease_end_window === '6_18') tags.push('Renewal window');
    if (answers.sf_range === 'lt_1000' || answers.sf_range === 'over_20000') tags.push('Flag for Jason');
    tags.push(leadSegment(answers) === 'nurture' ? 'Nurture' : (leadSegment(answers) === 'hot' ? 'Hot' : 'Warm'));
    return tags;
  }

  function a4Value(answers) {
    answers = answers || state.answers;
    var sf = SF_A4[answers.sf_range] || 'Not sure';
    return sf + ', ' + DEFAULT_LEASE_TERM;
  }

  function calendlyUrl(contact, answers) {
    contact = contact || state.contact;
    var parts = [];
    if (contact.first_name) parts.push('name=' + encodeURIComponent(contact.first_name));
    if (contact.email) parts.push('email=' + encodeURIComponent(contact.email));
    parts.push('a4=' + encodeURIComponent(a4Value(answers)));
    var utm = storedUtm();
    Object.keys(utm).forEach(function (k) {
      parts.push(encodeURIComponent(k) + '=' + encodeURIComponent(utm[k]));
    });
    return CALENDLY_BASE + '?' + parts.join('&');
  }

  function storedUtm() {
    var keys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'];
    var fromQuery = {};
    var params = new URLSearchParams(window.location.search);
    keys.forEach(function (k) { if (params.get(k)) fromQuery[k] = params.get(k); });
    if (Object.keys(fromQuery).length) {
      try { sessionStorage.setItem('es_utm', JSON.stringify(fromQuery)); } catch (e) {}
    }
    var stored = {};
    try { stored = JSON.parse(sessionStorage.getItem('es_utm') || '{}'); } catch (e) {}
    return Object.keys(fromQuery).length ? fromQuery : stored;
  }

  function crmPayload() {
    var answers = state.answers;
    var honeypot = $('contact-website');
    return {
      source: 'officebudgetcalculator.com/quiz',
      offer: 'Office Move-In Plan',
      submitted_at: new Date().toISOString(),
      source_page: window.location.href,
      name: state.contact.first_name,
      first_name: state.contact.first_name,
      email: state.contact.email,
      phone: state.contact.phone,
      company: state.contact.company,
      website: honeypot ? String(honeypot.value || '').trim() : '',
      situation: answers.situation,
      need_by: answers.need_by,
      lease_end_window: answers.situation === 'has_space' ? answers.lease_end_window : '',
      sf_range: answers.sf_range,
      areas_needed: answers.areas_needed.slice(),
      buy_preference: answers.buy_preference,
      own_or_rent: answers.buy_preference === 'purchase' ? '' : answers.own_or_rent,
      furniture_path: furniturePath(answers),
      biggest_worry: answers.biggest_worry,
      readiness: answers.readiness,
      lead_segment: leadSegment(answers),
      tags: tagsFor(answers),
      calendly_a4: a4Value(answers),
      lease_term: DEFAULT_LEASE_TERM
    };
  }

  function postLead(payload) {
    var cfg = window.EASY_SPACES_QUIZ_CRM || {};
    try { sessionStorage.setItem('es_quiz_lead', JSON.stringify(payload)); } catch (e) {}
    if (!cfg.endpoint) return Promise.resolve({ skipped: true });
    return fetch(cfg.endpoint, {
      method: 'POST',
      headers: cfg.headers || { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    }).then(function (res) {
      return { ok: res.ok, status: res.status };
    }).catch(function () {
      return { ok: false };
    });
  }

  function $(id) { return document.getElementById(id); }

  function setProgress() {
    var wrap = $('progress-wrap');
    var fill = $('progress-fill');
    var label = $('progress-label');
    if (state.screen === 'opening') {
      wrap.hidden = true;
      return;
    }
    wrap.hidden = false;
    var ids = state.answers.situation ? visibleQuestionIds() : ['q1', 'q2', 'q3', 'q4', 'q5', 'q6', 'q7', 'q8'];
    var total = ids.length + 1;
    var current = 0;
    if (state.screen === 'contact') current = ids.length;
    else if (state.screen === 'plan') current = total;
    else current = ids.indexOf(state.screen);
    var pct = 0;
    if (state.screen === 'plan') pct = 100;
    else if (state.screen === 'contact') pct = Math.round((ids.length / total) * 100);
    else pct = Math.round((current / total) * 100);
    fill.style.width = pct + '%';
    if (state.screen === 'plan') label.textContent = 'Your Office Move-In Plan';
    else if (state.screen === 'contact') label.textContent = 'Contact';
    else label.textContent = 'Question ' + (current + 1) + ' of ' + ids.length;
    if (state.screen !== 'plan' && state.screen !== 'contact' && pct < 8) fill.style.width = '8%';
  }

  function showScreen(id) {
    var screenId = id.indexOf('q') === 0 ? 'question' : id;
    document.querySelectorAll('.screen').forEach(function (el) {
      el.classList.toggle('is-active', el.id === 'screen-' + screenId);
    });
    state.screen = id;
    setProgress();
    window.scrollTo(0, 0);
    var heading = document.querySelector('#screen-' + screenId + ' h1, #screen-' + screenId + ' .question-text, #screen-' + screenId + ' .hook');
    if (heading) heading.setAttribute('tabindex', '-1');
  }

  function go(next) {
    if (state.screen !== next) state.history.push(state.screen);
    if (next.indexOf('q') === 0) renderQuestion(next);
    if (next === 'contact') renderContact();
    if (next === 'plan') renderPlan();
    showScreen(next);
  }

  function goBack() {
    var prev = state.history.pop();
    if (!prev) prev = 'opening';
    if (prev.indexOf('q') === 0) renderQuestion(prev);
    if (prev === 'contact') renderContact();
    showScreen(prev);
  }

  function nextAfter(qid) {
    if (qid === 'q1') return 'q2';
    if (qid === 'q2') return state.answers.situation === 'has_space' ? 'q3' : 'q4';
    if (qid === 'q3') return 'q4';
    if (qid === 'q4') return 'q5';
    if (qid === 'q5') return 'q6';
    if (qid === 'q6') return 'q7';
    if (qid === 'q7') return 'q8';
    if (qid === 'q8') return 'contact';
    return 'opening';
  }

  function transitionFor(qid) {
    if (qid === 'q4') {
      return state.answers.situation === 'has_space' ? 'Got it. Now let\'s size the space.' : 'Next, the size of the space.';
    }
    return QUESTIONS[qid].transitionIn || '';
  }

  function renderQuestion(qid) {
    var q = QUESTIONS[qid];
    var root = $('question-root');
    var selected = '';
    if (qid === 'q1') selected = state.answers.situation;
    if (qid === 'q2') selected = state.answers.need_by;
    if (qid === 'q3') selected = state.answers.lease_end_window;
    if (qid === 'q4') selected = state.answers.sf_range;
    if (qid === 'q6') selected = state.answers.buy_preference;
    if (qid === 'q7') selected = state.answers.biggest_worry;
    if (qid === 'q8') selected = state.answers.readiness;

    var html = '';
    html += '<p class="transition-line">' + escapeHtml(transitionFor(qid)) + '</p>';
    html += '<p class="question-hook">' + escapeHtml(q.hook) + '</p>';
    html += '<h1 class="question-text">' + escapeHtml(q.text) + '</h1>';
    html += '<div class="choice-list" role="' + (q.multi ? 'group' : 'listbox') + '" aria-label="' + escapeHtml(q.text) + '">';
    q.choices.forEach(function (choice) {
      var isOn = q.multi ? state.answers.areas_needed.indexOf(choice.value) !== -1 : selected === choice.value;
      html += '<button type="button" class="choice-btn' + (isOn ? ' is-selected' : '') + '" data-value="' + choice.value + '">' + escapeHtml(choice.label) + '</button>';
    });
    html += '</div>';

    if (qid === 'q6' && (state.answers.buy_preference === 'monthly' || state.answers.buy_preference === 'not_sure')) {
      html += '<div class="branch-block">';
      html += '<h2 class="question-text" style="font-size:1.2rem;">' + escapeHtml(COPY.q6Branch) + '</h2>';
      html += '<div class="choice-list">';
      q.branchChoices.forEach(function (choice) {
        var isOn = state.answers.own_or_rent === choice.value;
        html += '<button type="button" class="choice-btn' + (isOn ? ' is-selected' : '') + '" data-branch="' + choice.value + '">' + escapeHtml(choice.label) + '</button>';
      });
      html += '</div></div>';
    }

    html += '<div class="nav-row">';
    html += '<button type="button" class="back-btn" id="question-back">Back</button>';
    if (q.multi) html += '<button type="button" class="primary-btn" id="question-continue"' + (state.answers.areas_needed.length ? '' : ' disabled') + '>Continue</button>';
    html += '</div>';
    root.innerHTML = html;

    root.querySelectorAll('.choice-btn[data-value]').forEach(function (btn) {
      btn.addEventListener('click', function () { onChoice(qid, btn.getAttribute('data-value')); });
    });
    root.querySelectorAll('.choice-btn[data-branch]').forEach(function (btn) {
      btn.addEventListener('click', function () { onBranch(btn.getAttribute('data-branch')); });
    });
    $('question-back').addEventListener('click', goBack);
    var cont = $('question-continue');
    if (cont) cont.addEventListener('click', function () {
      if (!state.answers.areas_needed.length) return;
      track('quiz_step_complete', { step_id: 'q5', areas_needed: state.answers.areas_needed.join(',') });
      go('q6');
    });
  }

  function onChoice(qid, value) {
    if (qid === 'q1') {
      state.answers.situation = value;
      if (value !== 'has_space') state.answers.lease_end_window = '';
    } else if (qid === 'q2') state.answers.need_by = value;
    else if (qid === 'q3') state.answers.lease_end_window = value;
    else if (qid === 'q4') state.answers.sf_range = value;
    else if (qid === 'q5') {
      toggleArea(value);
      renderQuestion('q5');
      return;
    } else if (qid === 'q6') {
      state.answers.buy_preference = value;
      if (value === 'purchase') {
        state.answers.own_or_rent = '';
        track('quiz_step_complete', { step_id: 'q6', buy_preference: value, furniture_path: 'purchase' });
        go('q7');
        return;
      }
      state.answers.own_or_rent = '';
      renderQuestion('q6');
      return;
    } else if (qid === 'q7') state.answers.biggest_worry = value;
    else if (qid === 'q8') state.answers.readiness = value;

    track('quiz_step_complete', { step_id: qid, answer: value });
    go(nextAfter(qid));
  }

  function toggleArea(value) {
    var list = state.answers.areas_needed;
    if (value === 'not_sure') {
      state.answers.areas_needed = list.indexOf('not_sure') !== -1 ? [] : ['not_sure'];
      return;
    }
    state.answers.areas_needed = list.filter(function (v) { return v !== 'not_sure'; });
    var idx = state.answers.areas_needed.indexOf(value);
    if (idx === -1) state.answers.areas_needed.push(value);
    else state.answers.areas_needed.splice(idx, 1);
  }

  function onBranch(value) {
    state.answers.own_or_rent = value;
    track('quiz_step_complete', {
      step_id: 'q6_branch',
      buy_preference: state.answers.buy_preference,
      own_or_rent: value,
      furniture_path: furniturePath()
    });
    go('q7');
  }

  function renderContact() {
    $('contact-first').value = state.contact.first_name;
    $('contact-email').value = state.contact.email;
    $('contact-phone').value = state.contact.phone;
    $('contact-company').value = state.contact.company;
  }

  function worryOpen(worry) {
    if (worry === 'not_sure') return 'You are not sure of your biggest worry yet. We can name it on the consult.';
    return 'You named ' + LABELS.worry[worry].toLowerCase() + ' as your biggest worry.';
  }

  function areasCopy() {
    var areas = state.answers.areas_needed;
    if (!areas.length || areas.indexOf('not_sure') !== -1) return COPY.layoutConsult;
    return 'This setup covers: ' + areas.map(function (a) { return LABELS.areas[a]; }).join(', ') + '.';
  }

  function renderPlan() {
    var answers = state.answers;
    var path = furniturePath(answers);
    var segment = leadSegment(answers);
    var company = state.contact.company || 'your company';
    var situation = LABELS.situation[answers.situation];
    var timing = LABELS.need_by[answers.need_by];
    var sf = LABELS.sf_range[answers.sf_range];
    var bookUrl = calendlyUrl();
    var html = '';

    html += '<div class="plan-top">';
    html += '<h1>Your Office Move-In Plan for ' + escapeHtml(company) + '</h1>';
    html += '<p class="plan-snapshot">' + escapeHtml(situation + ', target timeline: ' + timing + ', about ' + sf + '.') + '</p>';
    html += '<p class="plan-open">' + escapeHtml(worryOpen(answers.biggest_worry)) + '</p>';
    html += '<p>' + escapeHtml(areasCopy()) + '</p>';
    html += '</div>';

    html += '<section class="plan-section"><h2>1. Your timeline</h2><ul>';
    (TIMELINE[answers.need_by] || []).forEach(function (step) {
      html += '<li>' + escapeHtml(step) + '</li>';
    });
    html += '</ul></section>';

    html += '<section class="plan-section"><h2>2. Your space next steps</h2>';
    if (answers.situation === 'needs_space') {
      html += '<p>' + escapeHtml(COPY.needsSpace) + '</p>';
    } else {
      html += '<p>' + escapeHtml(COPY.renewalNotice) + '</p>';
      html += '<p>' + escapeHtml(COPY.stayingOrMoving) + '</p>';
    }
    html += '</section>';

    html += '<section class="plan-section"><h2>3. Your furniture path</h2><div class="path-block">';
    if (path === 'purchase') {
      html += '<p>' + escapeHtml(COPY.purchasePath) + '</p>';
    } else if (path === 'rent_to_own') {
      html += '<p>' + escapeHtml(COPY.rtoPath) + '</p>';
      html += '<p>' + escapeHtml(COPY.rtoKeep) + '</p>';
    } else {
      html += '<p>' + escapeHtml(COPY.subPath) + '</p>';
      html += '<p>' + escapeHtml(COPY.subTerms) + '</p>';
      html += '<p>' + escapeHtml(COPY.subReturn) + '</p>';
    }
    html += '</div></section>';

    html += '<section class="plan-section"><h2>4. Your budget range</h2>';
    html += '<p>' + escapeHtml(BUDGET[answers.sf_range] || COPY.budgetUnknown) + '</p>';
    if (answers.sf_range !== 'not_sure') html += '<p class="plan-label">' + escapeHtml(COPY.budgetGuide) + '</p>';
    html += '</section>';

    html += '<section class="plan-section"><h2>5. What to bring to your consult</h2><ul>';
    if (answers.situation === 'has_space') {
      html += '<li>Lease end and notice dates' + (answers.lease_end_window ? ': ' + escapeHtml(LABELS.lease_end_window[answers.lease_end_window]) : '') + '</li>';
    } else {
      html += '<li>Target move-in timing: ' + escapeHtml(timing) + '</li>';
    }
    html += '<li>Square footage: ' + escapeHtml(sf) + '</li>';
    html += '<li>Areas to furnish: ' + escapeHtml(areasBring()) + '</li>';
    html += '<li>Biggest worry: ' + escapeHtml(LABELS.worry[answers.biggest_worry]) + '</li>';
    html += '</ul></section>';

    html += '<section class="plan-section"><h2>6. Next step</h2>';
    if (segment === 'nurture') {
      html += '<p>' + escapeHtml(COPY.nurtureLine) + '</p>';
      html += '<p><a class="book-link calendly-cta" data-cta="quiz_nurture" href="' + escapeHtml(bookUrl) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(COPY.nurtureLink) + '</a></p>';
    } else {
      html += '<p>' + escapeHtml(COPY.bookLine) + '</p>';
      html += '<div class="plan-actions"><a class="primary-btn calendly-cta" data-cta="quiz_book" href="' + escapeHtml(bookUrl) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(COPY.bookCta) + '</a></div>';
    }
    html += '</section>';

    html += '<div class="plan-bottom">';
    html += '<p>' + escapeHtml(COPY.proof) + '</p>';
    html += '<p class="signature">' + escapeHtml(COPY.signature) + '</p>';
    html += '</div>';
    html += '<div class="plan-actions"><button type="button" class="print-btn" id="print-plan">Print this plan</button></div>';

    $('plan-root').innerHTML = html;
    $('print-plan').addEventListener('click', function () { window.print(); });
    bindCalendlyClicks();
    track('quiz_plan_view', { lead_segment: segment, furniture_path: path });
  }

  function areasBring() {
    var areas = state.answers.areas_needed;
    if (!areas.length || areas.indexOf('not_sure') !== -1) return 'Not sure yet';
    return areas.map(function (a) { return LABELS.areas[a]; }).join(', ');
  }

  function bindCalendlyClicks() {
    document.querySelectorAll('.calendly-cta').forEach(function (link) {
      link.addEventListener('click', function () {
        track('calendly_click', {
          cta_location: link.getAttribute('data-cta') || 'quiz_plan',
          lead_segment: leadSegment(),
          furniture_path: furniturePath()
        });
      });
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function validEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  function onContactSubmit(event) {
    event.preventDefault();
    var first = $('contact-first').value.trim();
    var email = $('contact-email').value.trim();
    var phone = $('contact-phone').value.trim();
    var company = $('contact-company').value.trim();
    var error = $('contact-error');
    error.hidden = true;
    if (!first || !email || !phone || !company) {
      error.hidden = false;
      error.textContent = 'Please fill in first name, work email, phone, and company.';
      return;
    }
    if (!validEmail(email)) {
      error.hidden = false;
      error.textContent = 'Please enter a valid work email.';
      return;
    }
    state.contact = { first_name: first, email: email, phone: phone, company: company };
    var payload = crmPayload();
    track('quiz_contact_submit', {
      lead_segment: payload.lead_segment,
      furniture_path: payload.furniture_path
    });
    postLead(payload).then(function () { go('plan'); });
  }

  function startQuiz() {
    if (!state.started) {
      state.started = true;
      track('quiz_start', { page: 'office_move_in_plan_quiz' });
    }
    go('q1');
  }

  function init() {
    storedUtm();
    $('start-plan').addEventListener('click', startQuiz);
    $('contact-form').addEventListener('submit', onContactSubmit);
    $('contact-back').addEventListener('click', goBack);
    showScreen('opening');
  }

  window.OfficeMoveInQuiz = {
    COPY: COPY,
    QUESTIONS: QUESTIONS,
    furniturePath: furniturePath,
    leadSegment: leadSegment,
    a4Value: a4Value,
    calendlyUrl: calendlyUrl,
    crmPayload: crmPayload,
    visibleQuestionIds: visibleQuestionIds,
    getState: function () { return state; },
    setAnswers: function (answers) {
      Object.keys(answers).forEach(function (k) { state.answers[k] = answers[k]; });
    },
    setContact: function (contact) { state.contact = contact; }
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
