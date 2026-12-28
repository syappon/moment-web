// [data-rotate] の中の [data-item] を順番に見せる。下の線が端まで伸びたら次へ進む。
// カーソルを置いている間は止まり、線を押すとそこで固定する。動きを減らす設定では自動で進まない
for (const root of document.querySelectorAll<HTMLElement>('[data-rotate]')) {
  const items = [...root.querySelectorAll('[data-item]')];
  const dots = [...root.querySelectorAll<HTMLButtonElement>('.dots button')];
  let at = 0;
  const show = (i: number) => {
    at = i % items.length;
    items.forEach((c, n) => c.classList.toggle('on', n === at));
    dots.forEach((d, n) => {
      d.classList.toggle('on', n === at);
      d.setAttribute('aria-pressed', String(n === at));
    });
  };
  root.addEventListener('animationend', (e) => { if (e.animationName === 'dot-fill') show(at + 1); });
  dots.forEach((d, i) => d.addEventListener('click', () => { root.classList.remove('auto'); show(i); }));
  root.classList.add('ready', 'auto');
}
