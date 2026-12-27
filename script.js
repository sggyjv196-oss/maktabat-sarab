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

const productsWindow = $('products-window');
const openProducts = $('open-products');
const closeProducts = productsWindow?.querySelector('.window-close');

openProducts?.addEventListener('click', () => {
  if (typeof productsWindow?.showModal === 'function') {
    productsWindow.showModal();
  } else {
    productsWindow.setAttribute('open', '');
  }
});

closeProducts?.addEventListener('click', () => productsWindow.close());

productsWindow?.addEventListener('click', event => {
  if (event.target === productsWindow) productsWindow.close();
});

productsWindow?.querySelectorAll('.window-product, .window-contact').forEach(link => {
  link.addEventListener('click', () => productsWindow.close());
});

const schoolImageWindow = $('school-image-window');
const closeSchoolImage = schoolImageWindow?.querySelector('.school-image-close');

document.querySelectorAll('[data-school-preview]').forEach(button => {
  button.addEventListener('click', event => {
    event.preventDefault();
    if (typeof productsWindow?.close === 'function' && productsWindow.open) {
      productsWindow.close();
    }
    if (typeof schoolImageWindow?.showModal === 'function') {
      schoolImageWindow.showModal();
    } else {
      schoolImageWindow.setAttribute('open', '');
    }
  });
});

closeSchoolImage?.addEventListener('click', () => schoolImageWindow.close());
schoolImageWindow?.addEventListener('click', event => {
  if (event.target === schoolImageWindow) schoolImageWindow.close();
});

