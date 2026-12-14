(() => {
  'use strict';

  // Google Form that receives submitted checklists. Leave `action` empty to hide the Submit section.
  // action: https://docs.google.com/forms/d/e/<FORM_ID>/formResponse
  // fields: the entry numbers from the form's pre-filled link, e.g. 'entry.123456789'
  const SUBMIT = {
    action: 'https://docs.google.com/forms/d/e/1FAIpQLSfsEiiVsutzSiPt7ZDxMarjKmjsenQhnRFnr99ryJtcJ8MF6g/formResponse',
    fields: {
      regno: 'entry.446949093',
      lights: 'entry.516945173',
      cooling: 'entry.1271061346',
      computer: 'entry.535091552',
      equipment: 'entry.266911067',
      faults: 'entry.160054367'
    }
  };

  const form = document.querySelector('#daily-checklist');
  const status = document.querySelector('#checklist-status');
  const storageNote = document.querySelector('#storage-note');
  if (!form || !status) return;

  const storageKey = 'switch-off-think-green-checklist-v1';
  const regnoKey = 'switch-off-think-green-regno';
  const sentKey = 'switch-off-think-green-sent';
  const fields = Array.from(form.querySelectorAll('input[type="checkbox"]'));
  const submitBlock = document.querySelector('#submit-block');
  const regno = document.querySelector('#regno');
  const submitButton = form.querySelector('.submit-button');
  let canStore = true;

  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || '{}');
    for (const field of fields) field.checked = saved[field.name] === true;
    if (regno) regno.value = localStorage.getItem(regnoKey) || '';
  } catch {
    canStore = false;
    storageNote.textContent = 'Your browser cannot save this checklist. You can still tick items while this page is open.';
  }

  function save() {
    if (!canStore) return;
    try {
      const checked = Object.fromEntries(fields.map(field => [field.name, field.checked]));
      localStorage.setItem(storageKey, JSON.stringify(checked));
      status.textContent = 'Checklist saved in this browser.';
    } catch {
      canStore = false;
      storageNote.textContent = 'Your browser cannot save this checklist. You can still tick items while this page is open.';
      status.textContent = 'Checklist updated for this visit.';
    }
  }

  function today() {
    const d = new Date();
    return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
  }

  form.addEventListener('change', event => {
    if (event.target === regno) return;
    save();
    if (!canStore) status.textContent = 'Checklist updated for this visit.';
  });

  form.addEventListener('reset', event => {
    event.preventDefault();
    for (const field of fields) field.checked = false;
    save();
    status.textContent = 'Checklist reset for a new day.';
  });

  const submitReady = SUBMIT.action && Object.values(SUBMIT.fields).every(Boolean);
  if (submitReady && submitBlock) submitBlock.hidden = false;

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (!submitReady) return;

    const id = regno.value.trim().toUpperCase().replace(/\s+/g, '');
    if (id.length < 4) {
      status.textContent = 'Please enter your registration number before submitting.';
      regno.focus();
      return;
    }
    if (!fields.some(field => field.checked)) {
      status.textContent = 'Tick at least one check you completed today, then submit.';
      return;
    }
    let sentToday = '';
    try { sentToday = localStorage.getItem(sentKey) || ''; } catch { /* storage blocked */ }
    if (sentToday === `${today()}|${id}`) {
      status.textContent = 'You have already submitted today. Thank you! Come back tomorrow.';
      return;
    }

    const body = new URLSearchParams();
    body.append(SUBMIT.fields.regno, id);
    for (const field of fields) body.append(SUBMIT.fields[field.name], field.checked ? 'Yes' : 'No');

    submitButton.disabled = true;
    status.textContent = 'Sending…';
    try {
      // Google Forms does not allow reading the reply from another site, so a completed request counts as sent.
      await fetch(SUBMIT.action, { method: 'POST', mode: 'no-cors', body });
      try {
        localStorage.setItem(sentKey, `${today()}|${id}`);
        localStorage.setItem(regnoKey, id);
      } catch { /* storage blocked */ }
      status.textContent = 'Submitted. Thank you for switching off today!';
    } catch {
      status.textContent = 'Could not send. Check your internet connection and try again.';
    } finally {
      submitButton.disabled = false;
    }
  });
})();
