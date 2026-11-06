(() => {
  const canvas = document.querySelector('[data-telemetry]');
  if (!canvas) return;
  const get = selector => canvas.querySelector(selector);
  const samples = [...canvas.querySelectorAll('tbody tr')].map(row => ({
    point: row.dataset.point,
    note: row.dataset.note,
    time: row.cells[0].textContent,
    speed: row.cells[1].textContent,
    volts: row.cells[2].textContent
  }));
  const seek = get('[data-seek]');
  const play = get('[data-play]');
  const status = get('[data-status]');
  let index = 0;
  let timer = null;
  const intervalMs = 1300;
  function show(next, announce = false) {
    index = Math.max(0, Math.min(samples.length - 1, next));
    const sample = samples[index];
    seek.value = String(index);
    const label = `${sample.time}, sampel ${index + 1} dari ${samples.length}`;
    seek.setAttribute('aria-valuetext', label);
    get('[data-marker]').setAttribute('transform', `translate(${sample.point.replace(',', ' ')})`);
    get('[data-trail]').setAttribute('points', samples.slice(0, index + 1).map(s => s.point).join(' '));
    get('[data-time]').textContent = sample.time;
    get('[data-speed]').textContent = sample.speed;
    get('[data-volts]').textContent = sample.volts;
    get('[data-note]').textContent = sample.note;
    if (announce) status.textContent = `${label}. ${sample.speed}. ${sample.volts}. ${sample.note}`;
  }
  function pause() {
    clearInterval(timer);
    timer = null;
    play.innerHTML = '<span aria-hidden="true">▶</span> Putar';
  }
  play.addEventListener('click', () => {
    if (timer !== null) { pause(); show(index, true); return; }
    if (index === samples.length - 1) show(0);
    play.innerHTML = '<span aria-hidden="true">Ⅱ</span> Jeda';
    status.textContent = `Pemutaran dimulai dari ${samples[index].time}.`;
    timer = setInterval(() => {
      const next = index + 1;
      const atEnd = next >= samples.length - 1;
      show(next, atEnd);
      if (atEnd) pause();
    }, intervalMs);
  });
  seek.addEventListener('input', () => { pause(); show(Number(seek.value), true); });
  get('[data-reset]').addEventListener('click', () => { pause(); show(0, true); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); });
  window.addEventListener('pagehide', pause);
  show(0);
  get('.telemetry-controls').hidden = false;
})();
