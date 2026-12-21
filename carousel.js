const feed = document.querySelector('#feed');
const controls = document.querySelector('.controls');
const [prev, next] = controls.querySelectorAll('button');

function updateButtons() {
  const end = feed.scrollWidth - feed.clientWidth;
  controls.hidden = end <= 1;
  prev.disabled = feed.scrollLeft <= 1;
  next.disabled = feed.scrollLeft >= end - 1;
}

function advance(direction) {
  const step = feed.children[1].offsetLeft - feed.children[0].offsetLeft;
  const count = Number(getComputedStyle(feed).getPropertyValue('--count'));
  const position = Math.round(feed.scrollLeft / step);
  feed.scrollTo({
    left: (position + count * direction) * step,
    behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
  });
}

prev.addEventListener('click', () => advance(-1));
next.addEventListener('click', () => advance(1));
feed.addEventListener('scroll', updateButtons, { passive: true });
window.addEventListener('resize', updateButtons);
updateButtons();
