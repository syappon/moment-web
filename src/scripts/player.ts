// 動画と SoundCloud は、押されるまで読み込まない。
// スクリプトが動かないときは、どちらも普通のリンクとして外部サイトが開く。
const ORIGIN = 'https://www.youtube-nocookie.com';
const plain = (e: MouseEvent) => !(e.metaKey || e.ctrlKey || e.shiftKey || e.altKey);

for (const root of document.querySelectorAll<HTMLElement>('[data-youtube]')) {
  const stage = root.querySelector<HTMLElement>('.stage')!;
  const tracks = [...root.querySelectorAll<HTMLAnchorElement>('.tracks a')];
  const starts = tracks.map((a) => Number(a.dataset.start));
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
    next.src = `${ORIGIN}/embed/${root.dataset.youtube}?${q}`;
    next.title = `${root.dataset.title} クロスフェードデモ`;
    next.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    next.referrerPolicy = 'strict-origin-when-cross-origin';
    // 再生位置を知らせてもらうための合図
    next.addEventListener('load', () => send({ event: 'listening', id: 1 }));
    frame = next;
    stage.replaceChildren(next);
  };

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

  for (const a of root.querySelectorAll<HTMLAnchorElement>('a[data-start]')) {
    a.addEventListener('click', (e) => {
      if (!plain(e)) return;
      e.preventDefault();
      play(Number(a.dataset.start));
      const r = stage.getBoundingClientRect();
      if (r.top < 0 || r.bottom > innerHeight) stage.scrollIntoView({ block: 'center' });
    });
  }

  root.querySelector<HTMLAnchorElement>('[data-soundcloud]')?.addEventListener('click', (e) => {
    const box = root.querySelector<HTMLElement>('.soundcloud')!;
    // 2回目からは SoundCloud のページを開く
    if (!plain(e) || !box.hidden) return;
    e.preventDefault();
    send({ event: 'command', func: 'pauseVideo', args: [] });
    const link = e.currentTarget as HTMLAnchorElement;
    const sc = document.createElement('iframe');
    const q = new URLSearchParams({ url: link.href, color: '#1f8f7c', auto_play: 'true', show_comments: 'false', show_reposts: 'false', visual: 'false' });
    sc.src = `https://w.soundcloud.com/player/?${q}`;
    sc.title = `${root.dataset.title}（SoundCloud）`;
    sc.allow = 'autoplay';
    sc.width = '100%';
    sc.height = '390';
    box.append(sc);
    box.hidden = false;
    link.textContent = 'SoundCloudのページを開く';
    box.scrollIntoView({ block: 'center' });
  });
}
