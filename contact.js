const requestForm = document.querySelector('#service-request');
const budget = document.querySelector('#budget');
const budgetValue = document.querySelector('#budget-value');
const requestStatus = document.querySelector('#request-status');
const currency = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
});

function updateBudget() {
  const amount = budget.valueAsNumber;
  let description = 'Undecided';

  if (amount > 0) {
    description = currency.format(amount);
  }
  if (amount === Number(budget.max)) {
    description += '+';
  }

  budgetValue.value = description;
  budget.setAttribute('aria-valuetext', description);
}

budget.addEventListener('input', updateBudget);
window.addEventListener('pageshow', updateBudget);
updateBudget();

requestForm.addEventListener('submit', (event) => {
  event.preventDefault();
  requestForm.reset();
  updateBudget();
  requestStatus.textContent = 'Demo request complete. Your information stayed on this page.';
  requestStatus.hidden = false;
  requestStatus.focus();
});

requestForm.addEventListener('input', () => {
  requestStatus.hidden = true;
});

requestForm.querySelector('button[type="submit"]').disabled = false;
