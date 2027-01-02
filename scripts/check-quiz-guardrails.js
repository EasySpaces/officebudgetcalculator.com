#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const assert = require('assert');

const root = path.join(__dirname, '..');
const files = [
  'quiz/index.html',
  'assets/quiz.js',
  'assets/quiz.css'
];

const banned = [
  'aesthetic', 'curated', 'bespoke', 'elevated', 'synergy',
  'solutions-oriented', 'value-add', 'limited time', 'act now',
  "don't miss out", 'premium', 'seamless'
];
const retired = [
  'Workspace-as-a-Service', 'Space Blueprint', 'OfficeStack', 'Workspace Rate'
];

function customerFacingText() {
  const html = fs.readFileSync(path.join(root, 'quiz/index.html'), 'utf8');
  const js = fs.readFileSync(path.join(root, 'assets/quiz.js'), 'utf8');
  return html + '\n' + js;
}

function scanCopy() {
  const text = customerFacingText();
  assert.equal(text.includes('\u2014'), false, 'em dash found');
  assert.equal(text.includes('\u2013'), false, 'en dash found');
  banned.forEach((word) => {
    const re = new RegExp('\\b' + word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'i');
    assert.equal(re.test(text), false, 'banned word: ' + word);
  });
  retired.forEach((term) => {
    assert.equal(text.includes(term), false, 'retired term: ' + term);
  });
  assert.equal(/sms|text message|opt[- ]in/i.test(text), false, 'SMS mention found');
  assert.equal(text.includes('Monthly payments, flexible rental or rent-to-own options'), true);
  assert.equal(text.includes('Office Move-In Plan Quiz | OfficeBudgetCalculator.com'), true);
  assert.equal(
    text.includes('Answer 8 quick questions to get your Office Move-In Plan: timeline, space steps, furniture path, and budget guide from Easy Spaces.'),
    true
  );
  assert.equal(text.includes('G-3MG1RK27XV'), true);

  const title = 'Office Move-In Plan Quiz | OfficeBudgetCalculator.com';
  const desc = 'Answer 8 quick questions to get your Office Move-In Plan: timeline, space steps, furniture path, and budget guide from Easy Spaces.';
  assert.equal(title.length, 53);
  assert.equal(desc.length, 131);
}

function loadQuizApi() {
  const js = fs.readFileSync(path.join(root, 'assets/quiz.js'), 'utf8');
  const store = {};
  const context = {
    window: {},
    document: {
      readyState: 'complete',
      getElementById: () => ({
        addEventListener: () => {},
        hidden: false,
        style: {},
        value: '',
        textContent: '',
        innerHTML: '',
        setAttribute: () => {},
        focus: () => {}
      }),
      querySelector: () => null,
      querySelectorAll: () => [],
      addEventListener: () => {},
      createElement: () => ({ async: false, src: '' }),
      head: { appendChild: () => {} }
    },
    sessionStorage: {
      getItem: (k) => store[k] || null,
      setItem: (k, v) => { store[k] = String(v); }
    },
    URL,
    URLSearchParams,
    location: { search: '', href: 'https://officebudgetcalculator.com/quiz/' },
    gtag: () => {},
    fetch: () => Promise.resolve({ ok: true, status: 200 }),
    scrollTo: () => {}
  };
  context.window = context;
  context.window.location = context.location;
  context.window.sessionStorage = context.sessionStorage;
  context.window.EASY_SPACES_QUIZ_CRM = { endpoint: '' };
  vm.runInNewContext(js, context);
  return context.window.OfficeMoveInQuiz;
}

function testLogic() {
  const quiz = loadQuizApi();

  quiz.setAnswers({ situation: 'needs_space' });
  assert.deepEqual(quiz.visibleQuestionIds(), ['q1', 'q2', 'q4', 'q5', 'q6', 'q7', 'q8']);

  quiz.setAnswers({ situation: 'has_space' });
  assert.deepEqual(quiz.visibleQuestionIds(), ['q1', 'q2', 'q3', 'q4', 'q5', 'q6', 'q7', 'q8']);

  quiz.setAnswers({ buy_preference: 'purchase', own_or_rent: '' });
  assert.equal(quiz.furniturePath(), 'purchase');

  quiz.setAnswers({ buy_preference: 'monthly', own_or_rent: 'own_end' });
  assert.equal(quiz.furniturePath(), 'rent_to_own');

  quiz.setAnswers({ buy_preference: 'not_sure', own_or_rent: 'own_end' });
  assert.equal(quiz.furniturePath(), 'rent_to_own');

  quiz.setAnswers({ buy_preference: 'monthly', own_or_rent: 'rent' });
  assert.equal(quiz.furniturePath(), 'subscription');

  quiz.setAnswers({ buy_preference: 'not_sure', own_or_rent: 'not_sure' });
  assert.equal(quiz.furniturePath(), 'subscription');

  quiz.setAnswers({ need_by: 'lt_3', readiness: 'researching' });
  assert.equal(quiz.leadSegment(), 'hot');

  quiz.setAnswers({ need_by: '3_6', readiness: 'researching' });
  assert.equal(quiz.leadSegment(), 'warm');

  quiz.setAnswers({ need_by: '6_12', readiness: 'researching' });
  assert.equal(quiz.leadSegment(), 'nurture');

  quiz.setAnswers({ need_by: '12_plus', readiness: 'comparing' });
  assert.equal(quiz.leadSegment(), 'warm');

  quiz.setAnswers({ need_by: '6_12', readiness: 'ready' });
  assert.equal(quiz.leadSegment(), 'hot');

  quiz.setAnswers({ sf_range: '1000_2500' });
  assert.equal(quiz.a4Value(), '1,000 to 2,500 sf, 60-month term');

  quiz.setContact({ first_name: 'Olivia', email: 'olivia@example.com', phone: '4805550100', company: 'Acme' });
  const url = quiz.calendlyUrl();
  assert.equal(url.startsWith('https://calendly.com/interioravenue/15-minute-office-budget-call?'), true);
  const parsed = new URL(url);
  assert.equal(parsed.searchParams.get('name'), 'Olivia');
  assert.equal(parsed.searchParams.get('email'), 'olivia@example.com');
  assert.equal(parsed.searchParams.get('a4'), '1,000 to 2,500 sf, 60-month term');
  assert.equal(url.includes('a4=1%2C000%20to%202%2C500%20sf%2C%2060-month%20term'), true);

  const payload = quiz.crmPayload();
  assert.equal(payload.furniture_path, 'subscription');
  assert.equal(payload.lead_segment, 'hot');
  assert.equal(payload.source, 'officebudgetcalculator.com/quiz');
  assert.equal(payload.name, 'Olivia');
  assert.equal(payload.source_page, 'https://officebudgetcalculator.com/quiz/');
  assert.equal(payload.website, '');
  assert.equal(payload.situation, 'has_space');
  assert.equal(typeof payload.submitted_at, 'string');
}

scanCopy();
testLogic();
console.log('quiz guardrails and logic checks passed');
