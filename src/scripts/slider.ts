function setup(root: HTMLElement) {
  const track = root.querySelector<HTMLElement>('.track')!;
  const slides = [...track.children] as HTMLElement[];
  const links = slides.map((s) => s.querySelector('a')!);
  const count = root.querySelector('.count')!;
  const [prev, next] = root.querySelectorAll<HTMLButtonElement>(':scope > .bar button');
  const still = matchMedia('(prefers-reduced-motion: reduce)');

  // ---- 横送り
  const left = (i: number) => slides[i].offsetLeft - slides[0].offsetLeft;
  const end = () => track.scrollWidth - track.clientWidth;
  const now = () => {
    if (track.scrollLeft >= end() - 2) return slides.length - 1;
    const gaps = slides.map((_, i) => Math.abs(left(i) - track.scrollLeft));
    return gaps.indexOf(Math.min(...gaps));
  };
  const go = (i: number, smooth = true) =>
    track.scrollTo({ left: left(Math.max(0, Math.min(slides.length - 1, i))), behavior: smooth && !still.matches ? 'smooth' : 'instant' });
  const update = () => {
    const i = now();
    count.textContent = `${i + 1} / ${slides.length}`;
    prev.disabled = i === 0;
    next.disabled = i === slides.length - 1;
  };
  track.addEventListener('scroll', () => requestAnimationFrame(update), { passive: true });
  prev.addEventListener('click', () => go(now() - 1));
  next.addEventListener('click', () => go(now() + 1));

  // マウスでもつかんで動かせるようにする（指とトラックパッドはブラウザに任せる）
  let from: { x: number; scroll: number; at: number } | null = null;
  let moved = false;
  track.addEventListener('pointerdown', (e) => {
    moved = false;
    if (e.pointerType === 'mouse' && e.button === 0) from = { x: e.clientX, scroll: track.scrollLeft, at: now() };
  });
  window.addEventListener('pointermove', (e) => {
    if (!from) return;
    const dx = e.clientX - from.x;
    if (!moved && Math.abs(dx) < 6) return;
    moved = true;
    track.classList.add('drag');
    track.scrollLeft = from.scroll - dx;
  });
  const drop = (e: PointerEvent) => {
    if (!from) return;
    const { x, at } = from;
    from = null;
    if (!moved) return;
    const dx = e.clientX - x;
    const to = now() !== at ? now() : Math.abs(dx) > 40 ? at + (dx < 0 ? 1 : -1) : at;
    go(to);
    // 送り終わってから、端に吸い付く動きを戻す
    setTimeout(() => track.classList.remove('drag'), still.matches ? 0 : 500);
  };
  window.addEventListener('pointerup', drop);
  window.addEventListener('pointercancel', drop);

  // ---- 全画面
  const dialog = root.querySelector('dialog')!;
  const img = dialog.querySelector('img')!;
  const big = dialog.querySelector('.count')!;
  let at = 0;
  const show = (i: number) => {
    at = (i + links.length) % links.length;
    const thumb = links[at].querySelector('img')!;
    // 大きい画像が届くまでは、読み込み済みの画像を出しておく
    img.src = thumb.currentSrc || links[at].href;
    img.alt = thumb.alt;
    const want = at;
    const full = new Image();
    full.onload = () => { if (at === want) img.src = full.src; };
    full.src = links[at].href;
    new Image().src = links[(at + 1) % links.length].href;
    big.textContent = `${at + 1} / ${links.length}`;
  };
  links.forEach((a, i) =>
    a.addEventListener('click', (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      if (moved) return;
      show(i);
      dialog.showModal();
      document.documentElement.style.overflow = 'hidden';
    }),
  );
  dialog.addEventListener('close', () => {
    document.documentElement.style.overflow = '';
    go(at, false);
    links[at].focus({ preventScroll: true });
  });
  dialog.addEventListener('click', (e) => {
    const act = (e.target as HTMLElement).closest<HTMLElement>('[data-act]')?.dataset.act;
    if (act === 'prev') show(at - 1);
    if (act === 'next') show(at + 1);
    if (act === 'close') dialog.close();
  });
  dialog.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') show(at - 1);
    if (e.key === 'ArrowRight') show(at + 1);
  });
  let x = 0, y = 0, touches = 0;
  img.addEventListener('touchstart', (e) => {
    touches = e.touches.length;
    x = e.touches[0].clientX;
    y = e.touches[0].clientY;
  }, { passive: true });
  img.addEventListener('touchend', (e) => {
    if (touches !== 1 || (window.visualViewport?.scale ?? 1) > 1.05) return;
    const dx = e.changedTouches[0].clientX - x;
    const dy = e.changedTouches[0].clientY - y;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) show(dx < 0 ? at + 1 : at - 1);
  });
}

const start = () => document.querySelectorAll<HTMLElement>('[data-slider]').forEach(setup);
start();
document.addEventListener('panel', start); // タブで作品を切り替えたとき
