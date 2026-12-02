function setupSwitch(name) {
  const toggle = document.getElementById(`${name}-toggle`);
  const options = document.getElementById(`${name}-options`);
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
    options.querySelector('a').focus();
  });
  options.addEventListener('keydown', event => {
    if (event.key === 'Escape') close();
  });
  if (name === 'email') document.getElementById('email-close').addEventListener('click', close);
  else options.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setTimeout(close, 0)));
}
setupSwitch('email');
setupSwitch('resume');
