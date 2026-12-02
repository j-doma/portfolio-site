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

const copyTip = document.createElement('span');
copyTip.className = 'copy-tooltip';
copyTip.setAttribute('aria-hidden', 'true');
copyTip.hidden = true;
document.body.appendChild(copyTip);
let tipTimer, tipTarget;
function hideTip() {
  clearTimeout(tipTimer);
  copyTip.hidden = true;
  tipTarget = null;
}
function positionTip() {
  if (!tipTarget || !tipTarget.getClientRects().length) { hideTip(); return; }
  const rect = tipTarget.getBoundingClientRect();
  const center = rect.left + rect.width / 2;
  const half = copyTip.offsetWidth / 2;
  const x = Math.max(half + 6, Math.min(window.innerWidth - half - 6, center));
  const below = rect.top < copyTip.offsetHeight + 12;
  copyTip.classList.toggle('below', below);
  copyTip.style.left = `${x}px`;
  copyTip.style.top = `${below ? rect.bottom + 7 : rect.top - copyTip.offsetHeight - 7}px`;
  copyTip.style.setProperty('--arrow-x', `${center - x}px`);
}
window.addEventListener('scroll', positionTip, {passive: true});
window.addEventListener('resize', positionTip);
document.querySelectorAll('[data-copy]').forEach(button => {
  button.addEventListener('click', async () => {
    let message;
    try { await copyText(button.dataset.copy); message = 'Copied!'; }
    catch (_) { message = 'Copy failed'; }
    hideTip();
    tipTarget = button;
    copyTip.textContent = message;
    copyTip.hidden = false;
    positionTip();
    const status = document.getElementById('copy-status');
    if (status) status.textContent = message;
    tipTimer = setTimeout(hideTip, 1500);
  });
});
