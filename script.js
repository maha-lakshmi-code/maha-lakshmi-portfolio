const $ = id => document.getElementById(id);
const menu = $('menu'), nav = $('nav');
const setMenu = open => { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); };
menu.onclick = () => setMenu(!nav.classList.contains('open'));
nav.addEventListener('click', e => { if (e.target.tagName === 'A') setMenu(false); });
document.querySelectorAll('[data-service]').forEach(a => a.onclick = () => $('service').value = a.dataset.service);
$('year').textContent = new Date().getFullYear();
// Paste a Formspree form URL here to send from the page itself. Empty = email app.
const FORM_ENDPOINT = '';
document.querySelectorAll('[data-zoom]').forEach(a => a.addEventListener('click', e => {
  e.preventDefault();
  const img = $('zoom').querySelector('img');
  img.src = a.href; img.alt = a.querySelector('img').alt;
  $('zoom').showModal();
}));
$('form').addEventListener('submit', async e => {
  e.preventDefault(); // browser validation has already passed
  const d = new FormData(e.target);
  if (FORM_ENDPOINT) {
    $('status').textContent = 'Sending…';
    try {
      const r = await fetch(FORM_ENDPOINT, { method: 'POST', body: d, headers: { Accept: 'application/json' } });
      if (!r.ok) throw new Error(r.status);
      e.target.reset();
      $('status').textContent = 'Your enquiry was sent.';
    } catch {
      $('status').textContent = 'Sending failed. Please email mahakovvuri53@gmail.com.';
    }
    return;
  }
  const subject = encodeURIComponent('Project enquiry: ' + d.get('service'));
  const body = encodeURIComponent(`Name: ${d.get('name')}\nReply to: ${d.get('email')}\n\n${d.get('message')}`);
  location.href = `mailto:mahakovvuri53@gmail.com?subject=${subject}&body=${body}`;
  $('status').textContent = 'If no email app opened, write to mahakovvuri53@gmail.com directly.';
});
