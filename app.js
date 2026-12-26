const tabs = document.querySelector('.tour-tabs');
const buttons = [...tabs.querySelectorAll('[role="tab"]')];

function selectPanel(selected) {
  for (const button of buttons) {
    const active = selected === button;
    const panel = document.getElementById(button.getAttribute('aria-controls'));
    button.setAttribute('aria-selected', String(active));
    button.tabIndex = active ? 0 : -1;
    panel.hidden = !active;
  }
}

buttons.forEach((button, index) => {
  const panel = document.getElementById(button.getAttribute('aria-controls'));
  panel.setAttribute('role', 'tabpanel');
  panel.setAttribute('aria-labelledby', button.id);
  button.addEventListener('click', () => selectPanel(button));
  button.addEventListener('keydown', event => {
    const next = {
      ArrowLeft: (index + buttons.length - 1) % buttons.length,
      ArrowRight: (index + 1) % buttons.length,
      Home: 0,
      End: buttons.length - 1
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    selectPanel(buttons[next]);
    buttons[next].focus();
  });
});
selectPanel(buttons[0]);
tabs.hidden = false;

const dialog = document.querySelector('#lightbox');
const image = dialog.querySelector('img');
const navigation = dialog.querySelector('.lightbox-nav');
const [previous, next] = navigation.querySelectorAll('button');
let gallery = [];
let current = 0;

function showShot(index) {
  current = (index + gallery.length) % gallery.length;
  const shot = gallery[current];
  image.src = shot.dataset.image;
  image.alt = shot.querySelector('img').alt;
  navigation.hidden = gallery.length < 2;
  navigation.querySelector('span').textContent = `${current + 1} / ${gallery.length}`;
}

for (const button of document.querySelectorAll('[data-image]')) {
  button.addEventListener('click', () => {
    const group = button.closest('[data-gallery]');
    gallery = group ? [...group.querySelectorAll('[data-image]')] : [button];
    showShot(gallery.indexOf(button));
    dialog.showModal();
  });
}
previous.addEventListener('click', () => showShot(current - 1));
next.addEventListener('click', () => showShot(current + 1));
dialog.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') showShot(current - 1);
  if (event.key === 'ArrowRight') showShot(current + 1);
});
dialog.querySelector('.close-lightbox').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const r = dialog.getBoundingClientRect();
  if (event.clientY < r.top || event.clientY > r.bottom || event.clientX < r.left || event.clientX > r.right) dialog.close();
});

fetch('downloads/release.json?v=062').then(r=>{if(!r.ok)throw Error('Release metadata unavailable');return r.json()}).then(release=>{
 if(release.version !== '0.6.2' || release.build !== 18) return;
 if(release.notarized===true&&release.gatekeeper==='accepted')document.querySelector('#notary-label').textContent='APPLE NOTARIZED';
 document.querySelector('#release-size').textContent=`${(release.bytes/1048576).toFixed(1)} MB · Developer ID signed`;
}).catch(()=>{});
