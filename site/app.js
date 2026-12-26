const added = document.getElementById('added'), fact = document.getElementById('fact');
document.getElementById('note').addEventListener('submit', (e) => {
  e.preventDefault();
  const t = fact.value.trim(); if (!t) { fact.focus(); return; }
  const b = document.createElement('b'), m = document.createElement('mark');
  b.textContent = '[cli · — · just now]'; m.textContent = t;
  added.prepend(b, '\n', m, '\n\n');
  document.querySelector('.file pre').scrollTop = 0; fact.value = '';
});
document.querySelectorAll('.tabs button').forEach((b) => b.addEventListener('click', () => {
  document.querySelectorAll('.tabs button').forEach((o) => o.setAttribute('aria-pressed', o === b));
  document.getElementById('fname').textContent = b.dataset.f;
}));
document.getElementById('q').addEventListener('input', (e) => {
  const q = e.target.value.trim().toLowerCase(); let n = 0;
  document.querySelectorAll('#list li').forEach((li) => { li.hidden = !li.textContent.toLowerCase().includes(q); n += !li.hidden; });
  document.getElementById('none').hidden = n > 0;
});
document.querySelectorAll('.copy').forEach((b) => b.addEventListener('click', async () => {
  const c = b.parentElement.querySelector('pre');
  try { await navigator.clipboard.writeText(c.textContent); b.textContent = 'Copied'; } catch { b.textContent = 'Press Cmd C'; getSelection().selectAllChildren(c); }
  setTimeout(() => { b.textContent = 'Copy'; }, 1800);
}));
