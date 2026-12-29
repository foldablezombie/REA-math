'use strict';
(() => {
  const form = document.getElementById('k-form');
  const seed = document.getElementById('k-seed');
  const message = document.getElementById('k-feedback');
  const text = form.parentNode.dataset;
  const digits = document.querySelectorAll('.k-digits b');
  form.hidden = false;
  seed.addEventListener('focus', () => seed.select());
  form.addEventListener('submit', event => {
    event.preventDefault();
    const input = seed.value.trim().normalize('NFKC');
    if (!/^[0-9]{4}$/.test(input)) {
      seed.setAttribute('aria-invalid', 'true');
      message.textContent = text.error;
      seed.focus();
      return;
    }
    seed.removeAttribute('aria-invalid');
    const sorted = [...input].sort().reverse();
    const [a,b,c,d] = sorted.map(Number);
    const high = sorted.join('');
    const low = sorted.slice().reverse().join('');
    const result = Number(high) - Number(low);
    digits.forEach((digit,i) => { digit.textContent = sorted[i]; });
    document.getElementById('k-outer').textContent = a+' − '+d+' = '+(a-d);
    document.getElementById('k-inner').textContent = b+' − '+c+' = '+(b-c);
    document.getElementById('k-sub').textContent = high+' − '+low;
    document.getElementById('k-value').textContent = String(result).padStart(4,'0');
    message.textContent = !result ? text.same : result === 6174 ? text.yes : text.no;
  });
})();
