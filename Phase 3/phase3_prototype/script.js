//Fictional data for usability testing only
const locations = {
  a: {name: 'Sample Location A', address: '100 Example Street', dates: 'Example days 1–5', hours: '9 AM–4 PM'},
  b: {name: 'Sample Location B', address: '200 Example Avenue', dates: 'Example days 2–6', hours: '10 AM–6 PM'},
  c: {name: 'Sample Location C', address: '300 Example Road', dates: 'Example days 3–7', hours: '8 AM–3 PM'}
};

const form = document.getElementById('search-form');
const select = document.getElementById('location');
const search = document.getElementById('search-button');
const reset = document.getElementById('reset-button');
const error = document.getElementById('location-error');
const status = document.getElementById('status');
const results = document.getElementById('results');

function clearFeedback() {
  select.removeAttribute('aria-invalid');
  error.textContent = '';
  status.textContent = '';
  status.classList.remove('success');
  results.hidden = true;
}

select.addEventListener('change', clearFeedback);

reset.addEventListener('click', () => {
  form.reset();
  clearFeedback();
  select.focus();
});

form.addEventListener('submit', event => {
  event.preventDefault();
  clearFeedback();
  const item = locations[select.value];

  if (!item) {
    select.setAttribute('aria-invalid', 'true');
    error.textContent = 'Please select an early voting location.';
    select.focus();
    return;
  }

  //This is Simulating a short loading period. No network/db request is made.
  select.disabled = true;
  search.disabled = true;
  reset.disabled = true;
  search.textContent = 'Searching…';
  status.textContent = 'Loading voting information…';

  setTimeout(() => {
    for (const key of ['name', 'address', 'dates', 'hours']) {
      document.getElementById('result-' + key).textContent = item[key];
    }

    results.hidden = false;
    select.disabled = false;
    search.disabled = false;
    reset.disabled = false;
    search.textContent = 'Find Information';
    status.classList.add('success');
    status.textContent = 'Voting information loaded for ' + item.name + '.';
    results.focus();
  }, 800);
});
