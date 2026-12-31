// 動画は、押されるまで読み込まない。スクリプトが動かないときは、普通のリンクとして YouTube が開く。
const ORIGIN = 'https://www.youtube-nocookie.com';
const stage = document.querySelector<HTMLElement>('.stage[data-youtube]');

if (stage) {
  const tracks = [...document.querySelectorAll<HTMLAnchorElement>('a[data-track]')];
  const starts = tracks.map((a) => Number(a.dataset.start));
  // トップページ: 背景の動画を止めずに、ポップアップで出す
  const popup = document.querySelector<HTMLDialogElement>('dialog.popup');
  let frame: HTMLIFrameElement | null = null;
  let ready = false;

  const send = (msg: object) => frame?.contentWindow?.postMessage(JSON.stringify(msg), ORIGIN);

  const mark = (sec: number) => {
    const now = starts.findLastIndex((s) => sec >= s);
    tracks.forEach((a, i) => (i === now ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
  };

  const play = (sec: number) => {
    mark(sec);
    if (frame && ready) {
      send({ event: 'command', func: 'seekTo', args: [sec, true] });
      send({ event: 'command', func: 'playVideo', args: [] });
      return;
    }
    const next = document.createElement('iframe');
    const q = new URLSearchParams({ autoplay: '1', start: String(sec), enablejsapi: '1', playsinline: '1', rel: '0', origin: location.origin });
    next.src = `${ORIGIN}/embed/${stage.dataset.youtube}?${q}`;
    next.title = stage.dataset.title ?? '';
    next.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    next.referrerPolicy = 'strict-origin-when-cross-origin';
    // 再生位置を知らせてもらうための合図
    next.addEventListener('load', () => send({ event: 'listening', id: 1 }));
    if (popup) {
      popup.querySelector('.screen')!.append(next);
      frame = next;
      popup.showModal();
      document.documentElement.style.overflow = 'hidden';
      return;
    }
    if (frame) frame.replaceWith(next);
    else stage.append(next);
    frame = next;
    stage.classList.add('playing');
    next.focus({ preventScroll: true });
  };

  popup?.addEventListener('close', () => {
    frame?.remove(); // 音も止まる
    frame = null;
    ready = false;
    document.documentElement.style.overflow = '';
  });
  popup?.addEventListener('click', (e) => {
    if (e.target === popup || (e.target as Element).closest('button')) popup.close();
  });

  window.addEventListener('message', (e) => {
    if (e.origin !== ORIGIN || !frame || e.source !== frame.contentWindow || typeof e.data !== 'string') return;
    try {
      const { info } = JSON.parse(e.data);
      ready = true;
      if (typeof info?.currentTime === 'number') mark(info.currentTime + 0.5);
    } catch {
      /* 動画以外からの通知 */
    }
  });

  for (const a of document.querySelectorAll<HTMLAnchorElement>('a[data-start]')) {
    a.addEventListener('click', (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      play(Number(a.dataset.start));
      if (!popup) window.scrollTo({ top: stage.getBoundingClientRect().top + scrollY });
    });
  }
}
