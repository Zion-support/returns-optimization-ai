(() => {
  const form = document.querySelector('form');
  const inputs = [...form.querySelectorAll('input')];
  const result = document.getElementById('results');
  const error = form.querySelector('[role=alert]');
  const locale = document.documentElement.lang;
  const money = new Intl.NumberFormat(locale, { style: 'currency', currency: 'USD' });
  const units = new Intl.NumberFormat(locale, { maximumFractionDigits: 4 });
  function compare() {
    const invalid = inputs.find(node => !node.validity.valid);
    error.hidden = !invalid;
    result.hidden = !!invalid;
    if (invalid) {
      invalid.setAttribute('aria-invalid', 'true');
      invalid.focus();
      return false;
    }
    const [count, rate, price, reduction] = inputs.map(node => node.valueAsNumber);
    const initial = count * rate / 100;
    const change = initial * reduction / 100;
    [initial, initial - change, change].forEach((value, i) => {
      const cells = result.querySelectorAll('tbody tr')[i].cells;
      cells[1].textContent = units.format(value);
      cells[2].textContent = money.format(value * price);
    });
    document.getElementById('year').textContent = money.format(change * price * 12);
    return true;
  }
  function clear() {
    inputs.forEach(node => node.removeAttribute('aria-invalid'));
    error.hidden = result.hidden = true;
  }
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (compare()) result.focus();
  });
  form.addEventListener('input', clear);
  form.addEventListener('reset', () => { clear(); requestAnimationFrame(compare); });
  document.getElementById('print').addEventListener('click', () => window.print());
  form.hidden = false;
  compare();
})();
