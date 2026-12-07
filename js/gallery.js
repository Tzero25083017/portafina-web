const viewer = document.querySelector('#photo-viewer');
const enlargedPhoto = viewer.querySelector('img');
document.querySelectorAll('[data-photo]').forEach(link => {
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || !viewer.showModal) return;
    event.preventDefault();
    enlargedPhoto.alt = link.querySelector('img').alt;
    enlargedPhoto.src = link.href;
    viewer.showModal();
  });
});
viewer.addEventListener('close', () => enlargedPhoto.removeAttribute('src'));
