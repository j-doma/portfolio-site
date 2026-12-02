function setupSwitch(name) {
  const toggle = document.getElementById(`${name}-toggle`);
  const options = document.getElementById(`${name}-options`);
  if (!toggle || !options) return;
  function close() {
    options.hidden = true;
    toggle.hidden = false;
    toggle.setAttribute('aria-expanded', 'false');
    toggle.focus();
  }
  toggle.addEventListener('click', () => {
    toggle.setAttribute('aria-expanded', 'true');
    toggle.hidden = true;
    options.hidden = false;
    options.querySelector('a, [data-copy]')?.focus();
  });
  options.addEventListener('keydown', event => {
    if (event.key === 'Escape') close();
  });
  document.getElementById(`${name}-close`).addEventListener('click', close);
  if (name === 'resume') options.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setTimeout(close, 0)));
}
setupSwitch('email');
setupSwitch('resume');


async function copyText(value) {
  if (navigator.clipboard && window.isSecureContext) {
    try { await navigator.clipboard.writeText(value); return; } catch (_) {}
  }
  const field = document.createElement('textarea');
  const previous = document.activeElement;
  field.value = value;
  field.style.cssText = 'position:fixed;left:-9999px;top:0';
  document.body.appendChild(field);
  field.select();
  let success;
  try { success = document.execCommand('copy'); }
  finally { field.remove(); previous?.focus(); }
  if (!success) throw new Error('Copy failed');
}

document.querySelectorAll('[data-copy]').forEach(button => {
  const original = button.textContent;
  let timer;
  button.addEventListener('click', async () => {
    clearTimeout(timer);
    let message;
    try { await copyText(button.dataset.copy); message = 'Copied!'; }
    catch (_) { message = 'Copy failed'; }
    button.textContent = message;
    document.getElementById('copy-status').textContent = message;
    timer = setTimeout(() => { button.textContent = original; }, 1500);
  });
});
