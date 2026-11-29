/* Ambient ASCII wallpaper.
   The devault clips are decoration, so they are only fetched when the visitor
   has not asked for reduced motion and is not on a metered connection. Until
   then — and whenever the clip is stopped — the static poster on .ambient
   carries the room, so there is never a blank hole in the wall. */

const layer = document.querySelector('.ambient');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const portrait = matchMedia('(max-aspect-ratio: 1/1)');
const metered = navigator.connection?.saveData === true;

let video = null;

/* Portrait screens get the lilac bloom, landscape the goldfish tiles. */
function sourceFor() {
  return portrait.matches ? './assets/ambient-bloom.mp4' : './assets/ambient-goldfish.mp4';
}

function stop() {
  if (!video) return;
  video.pause();
  video.remove();
  video = null;
  layer.classList.remove('ambient-live');
}

function play() {
  /* A background tab stays still until the reader looks at it again. */
  if (video && !document.hidden) video.play().catch(() => {});
}

function sync() {
  if (!layer) return;
  layer.classList.toggle('ambient-portrait', portrait.matches);
  if (motion.matches || metered) {
    stop();
    return;
  }
  if (!video) {
    video = document.createElement('video');
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.preload = 'auto';
    video.tabIndex = -1;
    video.setAttribute('aria-hidden', 'true');
    layer.appendChild(video);
    layer.classList.add('ambient-live');
  }
  if (video.getAttribute('src') !== sourceFor()) video.src = sourceFor();
  play();
}

motion.addEventListener('change', sync);
portrait.addEventListener('change', sync);
document.addEventListener('visibilitychange', () => {
  if (!video) return;
  if (document.hidden) video.pause();
  else play();
});

sync();
