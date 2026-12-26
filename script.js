const $ = id => document.getElementById(id);
$('year').textContent = new Date().getFullYear();

document.querySelectorAll('[data-telegram-link]').forEach(link => {
  link.addEventListener('click', event => {
    event.preventDefault();
    const fallback = () => {
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.location.href = 'https://t.me/ssssl_12';
    };
    const timer = setTimeout(fallback, 1200);
    const onVisibilityChange = () => {
      if (document.hidden) {
        clearTimeout(timer);
        document.removeEventListener('visibilitychange', onVisibilityChange);
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);
    window.location.href = link.href;
  });
});

const printPaper = () => {
  const p = $('paper');
  p.style.animation = 'none';
  void p.offsetWidth;
  p.style.animation = '';
};

setInterval(printPaper, 20000);

