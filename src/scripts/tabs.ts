// タブを押したら、行き先のページから #panel だけを取ってきて入れ替える。URL とタイトルも合わせて変える
const pages = new Map<string, Promise<Document>>();
const load = (url: string) => {
  if (!pages.has(url)) {
    const page = fetch(url).then(async (r) => {
      if (!r.ok) throw new Error(String(r.status));
      return new DOMParser().parseFromString(await r.text(), 'text/html');
    });
    page.catch(() => pages.delete(url));
    pages.set(url, page);
  }
  return pages.get(url)!;
};
const here = () => location.origin + location.pathname;
let latest = 0;

async function show(url: string, push: boolean) {
  const turn = ++latest;
  try {
    const page = await load(url);
    const next = document.importNode(page.querySelector('#panel')!, true);
    // 先頭の写真が用意できてから替える（待つのは少しだけ）
    const img = next.querySelector('img');
    if (img) await Promise.race([img.decode().catch(() => {}), new Promise((r) => setTimeout(r, 600))]);
    if (turn !== latest) return;
    document.querySelector('#panel')!.replaceWith(next);
    document.title = page.title;
    if (push) history.pushState(null, '', url);
    const now = page.querySelector<HTMLAnchorElement>('[data-tabs] a[aria-current]')?.getAttribute('href');
    for (const a of document.querySelectorAll('[data-tabs] a')) {
      if (a.getAttribute('href') === now) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    }
    document.dispatchEvent(new Event('panel'));
  } catch {
    location.href = url;
  }
}

for (const a of document.querySelectorAll<HTMLAnchorElement>('[data-tabs] a')) {
  a.addEventListener('pointerenter', () => void load(a.href).catch(() => {}));
  a.addEventListener('click', (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (!a.hasAttribute('aria-current')) show(a.href, true);
  });
}
let shown = here();
document.addEventListener('panel', () => (shown = here()));
window.addEventListener('popstate', () => {
  if (here() !== shown) show(here(), false);
});
