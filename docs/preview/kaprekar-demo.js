'use strict';
(() => {
  const form = document.getElementById('k-form');
  const seed = document.getElementById('k-seed');
  const message = document.getElementById('k-feedback');
  const text = document.getElementById('k-try').dataset;
  const presets = document.getElementById('k-presets');
  const choices = presets.querySelectorAll('button');
  form.hidden = presets.hidden = false;
  choices.forEach(button => button.addEventListener('click', () => {
    seed.value = button.textContent;
    form.requestSubmit();
  }));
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
    choices.forEach(button => button.setAttribute('aria-pressed', String(button.textContent === input)));
    document.getElementById('k-outer').classList.toggle('miss', a-d !== 6);
    document.getElementById('k-inner').classList.toggle('miss', b-c !== 2);
    document.getElementById('k-outer').textContent = a+' − '+d+' = '+(a-d);
    document.getElementById('k-inner').textContent = b+' − '+c+' = '+(b-c);
    document.getElementById('k-sub').textContent = high+' − '+low;
    document.getElementById('k-value').textContent = String(result).padStart(4,'0');
    message.textContent = input === '8531' ? text.changed :
      !result ? text.same : result === 6174 ? text.yes : text.no;
  });
})();
