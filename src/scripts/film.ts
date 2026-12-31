// トップの背景の動画。ネオンが点く所は最初の1回だけ見せ、最後まで来たら、点いたままの所（data-from 秒）に戻って流し続ける
const video = document.querySelector<HTMLVideoElement>('.stage video');

if (video) {
  const stage = video.closest('.stage')!;
  const [wide, tall] = video.querySelectorAll('source');
  const landscape = matchMedia(wide.media);
  const motion = matchMedia(tall.media); // 動きを減らす設定では、CSS で隠して読み込みもしない
  const start = () => {
    if (!motion.matches) return;
    video.play().catch((e: DOMException) => {
      // 省電力などで自動再生が止められたら、写真とロゴを出す
      if (e.name === 'NotAllowedError') stage.classList.add('still');
    });
  };
  // 画面の向きが変わったら、横長と縦長の動画を選び直す
  const reload = () => { video.load(); start(); };
  landscape.addEventListener('change', reload);
  motion.addEventListener('change', reload);
  video.addEventListener('ended', () => {
    video.currentTime = Number(video.dataset.from);
    start();
  });
  // 縦長の動画は最後の候補なので、これも読めなければ流せるものが無い
  const fail = () => { if (motion.matches) stage.classList.add('still'); };
  tall.addEventListener('error', fail);
  if (video.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) fail(); // このスクリプトより先に失敗していたとき
  else start();
}
