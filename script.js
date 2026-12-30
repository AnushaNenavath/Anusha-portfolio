function show() {
    const id = location.hash.slice(1) || 'home';
    document.querySelectorAll('main, .sec').forEach(el => el.style.display = el.id === id ? '' : 'none');
    window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', show);
  show();
  function send(e) {
    e.preventDefault();
    const v = id => encodeURIComponent(document.getElementById(id).value);
    location.href = 'mailto:anushanenavath2002@gmail.com?subject=Message from ' + v('n') + '&body=' + v('t') + '%0A%0AReply to: ' + v('m');
  }

// Mobile menu
const menu = document.getElementById('menu');
document.querySelector('.hamburger').addEventListener('click', () => menu.classList.toggle('open'));
window.addEventListener('hashchange', () => menu.classList.remove('open'));
