(() => {
  'use strict';

  const form = document.querySelector('#daily-checklist');
  const status = document.querySelector('#checklist-status');
  const storageNote = document.querySelector('#storage-note');
  if (!form || !status) return;

  const storageKey = 'switch-off-think-green-checklist-v1';
  const fields = Array.from(form.querySelectorAll('input[type="checkbox"]'));
  let canStore = true;

  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || '{}');
    for (const field of fields) field.checked = saved[field.name] === true;
  } catch {
    canStore = false;
    storageNote.textContent = 'Your browser cannot save this checklist. You can still tick items while this page is open. Nothing is sent anywhere.';
  }

  function save() {
    if (!canStore) return;
    try {
      const checked = Object.fromEntries(fields.map(field => [field.name, field.checked]));
      localStorage.setItem(storageKey, JSON.stringify(checked));
      status.textContent = 'Checklist saved in this browser.';
    } catch {
      canStore = false;
      storageNote.textContent = 'Your browser cannot save this checklist. You can still tick items while this page is open. Nothing is sent anywhere.';
      status.textContent = 'Checklist updated for this visit.';
    }
  }

  form.addEventListener('change', () => {
    save();
    if (!canStore) status.textContent = 'Checklist updated for this visit.';
  });

  form.addEventListener('reset', event => {
    event.preventDefault();
    for (const field of fields) field.checked = false;
    save();
    status.textContent = 'Checklist reset for a new day.';
  });
})();
