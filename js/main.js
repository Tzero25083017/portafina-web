document.documentElement.classList.add('js');

const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#site-nav');
function setMenu(open) {
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'メニューを閉じる' : 'メニューを開く');
  menuButton.textContent = open ? '×' : '☰';
}
menuButton.addEventListener('click', () => setMenu(menuButton.getAttribute('aria-expanded') === 'false'));
navigation.addEventListener('click', event => {
  if (event.target.closest('a')) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menuButton.focus();
  }
});

const entranceVideo = document.querySelector('#entrance-video');
if (entranceVideo) {
  const motionButton = document.querySelector('#motion-toggle');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  function updateMotionButton() {
    motionButton.textContent = entranceVideo.paused ? '背景動画を再生' : '背景動画を一時停止';
  }
  function playBackground() {
    entranceVideo.play().catch(updateMotionButton);
  }
  entranceVideo.addEventListener('canplay', () => { motionButton.hidden = false; });
  entranceVideo.addEventListener('play', updateMotionButton);
  entranceVideo.addEventListener('pause', updateMotionButton);
  entranceVideo.addEventListener('error', () => { entranceVideo.hidden = true; motionButton.hidden = true; });
  motionButton.addEventListener('click', () => {
    if (entranceVideo.paused) playBackground();
    else entranceVideo.pause();
  });
  reduceMotion.addEventListener('change', () => {
    if (reduceMotion.matches) entranceVideo.pause();
  });
  updateMotionButton();
  if (!reduceMotion.matches) playBackground();
}

const projectVideo = document.querySelector('#project-video');
if (projectVideo) {
  const control = document.querySelector('#project-video-control');
  const status = document.querySelector('#project-video-status');
  let hasStarted = false;

  // Show a frame from the original video before the first play.
  function showPreviewFrame() {
    if (!hasStarted && projectVideo.duration > 5) projectVideo.currentTime = 5;
  }
  projectVideo.addEventListener('loadedmetadata', showPreviewFrame);
  if (projectVideo.readyState > 0) showPreviewFrame();

  function updateControl() {
    const playing = !projectVideo.paused && !projectVideo.ended;
    control.textContent = playing ? '一時停止' : '再生';

  }
  for (const eventName of ['play', 'pause', 'ended']) {
    projectVideo.addEventListener(eventName, updateControl);
  }

  projectVideo.addEventListener('error', () => { status.hidden = false; });
  if (projectVideo.error) status.hidden = false;
  control.addEventListener('click', async () => {
    if (!projectVideo.paused) {
      projectVideo.pause();
      return;
    }

    try {
      if (!hasStarted) {
        hasStarted = true;
        if (projectVideo.readyState > 0) projectVideo.currentTime = 0;
      }
      await projectVideo.play();
      status.hidden = true;
    } catch {
      status.hidden = false;
    }
  });
}

const detailLinks = document.querySelectorAll('#rpg-detail-link, [data-works-detail]');
for (const link of detailLinks) {
  // The URL keeps the works scroll position even under file://.
  link.addEventListener('click', event => {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const destination = new URL(link.href);
    destination.searchParams.set('scroll', Math.round(window.scrollY));
    window.location.assign(destination.href);
  });
}

const scrollParam = new URLSearchParams(window.location.search).get('scroll');
const returnScroll = scrollParam !== null && /^\d{1,7}$/.test(scrollParam) ? Number(scrollParam) : null;
if (returnScroll !== null) {
  for (const link of document.querySelectorAll('#rpg-return-link, [data-works-return]')) {
    link.href = 'works.html?scroll=' + returnScroll;
  }
  if (detailLinks.length) {
    // Restore after the images and fonts establish the page height.
    window.addEventListener('load', () => {
      document.fonts.ready.then(() => window.scrollTo(0, returnScroll));
    }, { once: true });
  }
}

const cover = document.querySelector('#rpg-cover');
if (cover) {
  function showCoverTranscript() {
    cover.hidden = true;
    cover.closest('.rpg-panel').querySelector('details').open = true;
  }
  cover.addEventListener('error', showCoverTranscript);
  if (cover.complete && !cover.naturalWidth) showCoverTranscript();
}
