// <booking-call name="Freya" src="assets/booking-call.mp3" accent="#7162c8" dark="#1f1147" play-on="freya:play-demo">
// One example call with its words, sound wave and booking details filling in as it plays (from Answered's "From first
// hello to booked"). Used on every customer website, so the recording and its timings live in one place.
(() => {
  if (customElements.get('booking-call')) return;
  const LENGTH = 81.11;
  const LINES = [
    [0, 1, 'Thanks for calling Bright Smile Dental. How can I help you today?'],
    [4.4, 0, 'Hey, do you guys accept new patients?'],
    [9.6, 1, 'Yes, we do accept new patients. Would you like to book your first appointment with us, or is there something specific you’d like to know first?'],
    [18, 0, 'Yeah, I just want to book a normal checkup.'],
    [22.9, 1, 'No problem. We can book you in for a standard checkup and clean. Can I get your full name please?'],
    [28.5, 0, 'Jack Smith.'],
    [32.1, 1, 'Thanks, Jack. Is that Smith, S-M-I-T-H?'],
    [37, 1, 'Thank you. You mentioned this is your first visit with us, so we’ll book you as a new patient.'],
    [43.2, 1, 'When would you like to come in for your checkup? We have availability this week, from Tuesday the 8th through Saturday the 12th of September.'],
    [51.1, 1, 'Would you prefer a morning or afternoon?'],
    [53.9, 0, 'I want a morning one. Can you do Wednesday, 10 am?'],
    [59.6, 1, 'Yes, we have a 10 am slot available on Wednesday the 9th of September. I’ll book you in for a new patient checkup and clean with us.'],
    [69.1, 0, 'No, thank you. That’s great.'],
    [73, 1, 'You’re all booked in, Jack. Wednesday the 9th of September at 10 am for your new patient checkup. We’ll see you then.'],
  ];
  const DETAILS = [
    ['Customer', 'Jack Smith', 29.8, 'user'],
    ['Service', 'New patient checkup & clean', 26, 'tick'],
    ['Time', 'Wed 9 Sep · 10:00 am', 65.4, 'cal'],
  ];
  const CONFIRMED = 75;
  const WAVES = [8, 12, 18, 10, 22, 15, 27, 12, 20, 29, 16, 24, 10, 18, 26, 13, 22, 30, 14, 19, 25, 11, 17, 23, 9, 16, 20, 12, 18, 14];
  const PATHS = {
    phone: '<path d="M13.8 16.6a1 1 0 0 0 1.2-.3l.4-.5A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.5.4a1 1 0 0 0-.3 1.2 14 14 0 0 0 6.4 6.4"/>',
    user: '<circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 0 0-16 0"/>',
    tick: '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
    cal: '<path d="M8 2v4M16 2v4M3 10h18"/><rect width="18" height="18" x="3" y="4" rx="2"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6h4"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    back: '<path d="M3 12a9 9 0 1 0 9-9 9.7 9.7 0 0 0-6.7 2.7L3 8"/><path d="M3 3v5h5"/>',
    on: '<path d="M21 12a9 9 0 1 1-9-9c2.5 0 4.9 1 6.7 2.7L21 8"/><path d="M21 3v5h-5"/>',
  };
  const icon = (name, size = 16) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${PATHS[name]}</svg>`;
  const clock = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  const colour = (v, fallback) => (/^#[0-9a-f]{6}$/i.test(v || '') ? v : fallback);
  const esc = s => s.replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`);

  const CSS = `
:host{display:block;text-align:left;--ink:#1c2230;--soft:#5d6678;--line:#e3e6ee}
*{box-sizing:border-box;margin:0}
button,input{font:inherit}
.card{position:relative;border:1px solid var(--line);border-radius:18px;overflow:hidden;background:#fff;color:var(--ink);box-shadow:0 30px 70px -42px rgba(30,35,70,.5)}
.top{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px 16px;padding:14px 20px;border-bottom:1px solid var(--line)}
.who{display:flex;align-items:center;gap:12px;min-width:0}
.ring{position:relative;flex:none;display:grid;place-items:center;width:38px;height:38px;border-radius:50%;background:var(--tint);color:var(--accent)}
.ring::after{content:"";position:absolute;top:0;right:0;width:8px;height:8px;border-radius:50%;border:2px solid #fff;background:#10b981}
.biz{display:flex;flex-wrap:wrap;align-items:center;gap:4px 8px;font-size:15px;font-weight:600}
.chip{padding:3px 8px;border-radius:99px;background:#e9f8f1;color:#08694a;font-size:10px;font-weight:700;letter-spacing:.07em;text-transform:uppercase}
.sub,.time{font-size:12.5px;line-height:1.5;color:var(--soft)}
.time{display:flex;align-items:center;gap:6px;font-variant-numeric:tabular-nums}
.body{display:grid;grid-template-columns:minmax(0,1fr) 350px;gap:20px;padding:20px;background:#f6f7fb}
.talk{display:flex;flex-direction:column;justify-content:space-between;min-height:256px;padding:22px;border-radius:14px;background:#fff}
.line{min-height:128px;display:flex;flex-direction:column;justify-content:center}
.line>div{animation:in .28s cubic-bezier(.22,1,.36,1)}
.name{display:flex;align-items:center;gap:8px;margin-bottom:8px;font-size:12.5px;font-weight:600;color:var(--soft)}
.name i{display:grid;place-items:center;width:24px;height:24px;border-radius:50%;background:#eef0f5;color:var(--ink)}
.agent .name{color:var(--accent)}.agent .name i{background:var(--accent);color:#fff}
.said{max-width:42ch;font-size:20px;line-height:1.42;font-weight:500;letter-spacing:-.015em}
.wave{display:flex;align-items:center;gap:3px;height:30px;margin:14px 0 6px;overflow:hidden}
.wave span{flex:none;width:3px;height:calc(var(--h)*.48px);min-height:4px;border-radius:9px;background:var(--accent)}
.playing .wave span{animation:wave var(--d) ease-in-out var(--w) infinite alternate}
.seek{display:block;width:100%;height:22px;background:none;cursor:pointer;-webkit-appearance:none;appearance:none;--p:0%}
.seek::-webkit-slider-runnable-track{height:3px;border-radius:9px;background:linear-gradient(to right,var(--accent) var(--p),#d9dcea var(--p))}
.seek::-moz-range-track{height:3px;border-radius:9px;background:linear-gradient(to right,var(--accent) var(--p),#d9dcea var(--p))}
.seek::-webkit-slider-thumb{-webkit-appearance:none;width:13px;height:13px;margin-top:-5px;border-radius:50%;background:var(--accent)}
.seek::-moz-range-thumb{width:13px;height:13px;border:0;border-radius:50%;background:var(--accent)}
.keys{display:flex;align-items:center;justify-content:center;gap:10px;margin-top:8px}
.keys button{display:grid;place-items:center;border:0;border-radius:50%;cursor:pointer}
.skip{position:relative;width:44px;height:44px;background:none;color:var(--soft)}
.skip b{position:absolute;font-size:8px}
.skip:hover{background:var(--tint);color:var(--accent)}
.play{width:52px;height:52px;background:var(--dark);color:#fff}
.play:hover{filter:brightness(1.15)}
:focus-visible{outline:3px solid var(--accent);outline-offset:2px}
.book{align-self:start;padding:18px;border:1px solid var(--line);border-radius:14px;background:#fff;box-shadow:0 22px 44px -30px rgba(30,35,70,.5)}
.bh{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:12px}
.bh small{display:block;font-size:11px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--accent)}
.bh strong{display:block;margin-top:3px;font-size:18px;font-weight:600;letter-spacing:-.02em}
.bi{display:grid;place-items:center;width:36px;height:36px;border-radius:50%;background:#f1f3f8;color:var(--soft)}
.row{display:grid;grid-template-columns:32px 66px 1fr;align-items:center;gap:8px;min-height:56px;border-top:1px solid var(--line);font-size:12.5px;color:var(--soft)}
.row i{display:grid;place-items:center;width:32px;height:32px;border-radius:50%;background:#f1f3f8;color:#8d95a6;transition:.3s}
.row b{text-align:right;font-size:14px;font-weight:600;color:#717a8c}
.row.got i{background:var(--tint);color:var(--accent)}
.row.got b{color:var(--ink);animation:slide .3s}
.end{display:flex;align-items:center;gap:12px;padding:12px;border:1px solid var(--line);border-radius:12px;background:#f8f9fc;font-size:12px;line-height:1.4;color:var(--soft);transition:.3s}
.end i{flex:none;display:grid;place-items:center;width:32px;height:32px;border-radius:50%;background:#fff;color:#8d95a6}
.end b{display:block;font-size:13.5px;font-weight:600}
.done .end{border-color:#a7e3cb;background:#edfaf4}.done .end b{color:#064e3b}.done .end i{background:#10b981;color:#fff}
.done .bi{background:#e9f8f1;color:#059669;animation:pop .4s}
details{margin-top:14px;font-size:14px;color:inherit}
summary{display:inline-block;padding:8px 0;font-weight:600;cursor:pointer}
ol{list-style:none;margin-top:8px;padding:18px 20px;border:1px solid var(--line);border-radius:14px;background:#fff;color:var(--ink);display:grid;gap:12px;line-height:1.5}
ol b{display:block;font-size:12.5px;color:var(--soft)}
.fail{margin-top:8px;font-size:13px;color:#a3231b}
@keyframes in{from{opacity:0;transform:translateY(10px)}}
@keyframes slide{from{opacity:0;transform:translateX(6px)}}
@keyframes pop{from{transform:scale(.8)}60%{transform:scale(1.1)}}
@keyframes wave{from{height:calc(var(--h)*.45px)}to{height:calc(var(--h)*1px)}}
@media(max-width:900px){.body{grid-template-columns:minmax(0,1fr);gap:14px;padding:14px}.talk{padding:18px}.said{font-size:17.5px}.line{min-height:158px}}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
`;

  class BookingCall extends HTMLElement {
    connectedCallback() {
      if (this.shadowRoot) return this.listen();
      const name = this.getAttribute('name') || 'AI receptionist', accent = colour(this.getAttribute('accent'), '#533afd');
      const root = this.attachShadow({ mode: 'open' });
      root.innerHTML = `<style>${CSS}</style><div class="all" style="--accent:${accent};--dark:${colour(this.getAttribute('dark'), accent)};--tint:${accent}1a">
<audio preload="metadata"></audio>
<div class="card"><div class="top"><div class="who"><span class="ring">${icon('phone', 17)}</span><div><div class="biz">Bright Smile Dental <span class="chip">Example call</span></div><p class="sub">${esc(name)} receptionist · New patient booking</p></div></div><div class="time">${icon('clock', 14)}<span></span></div></div>
<div class="body"><div class="talk"><div class="line"></div><div><div class="wave" aria-hidden="true">${WAVES.map((h, i) => `<span style="--h:${h};--d:${(0.3 + (i % 4) * 0.06).toFixed(2)}s;--w:-${((i % 7) * 0.09).toFixed(2)}s"></span>`).join('')}</div>
<input class="seek" type="range" min="0" max="${LENGTH}" step="0.1" value="0" aria-label="Move through the example call">
<div class="keys"><button type="button" class="skip" data-skip="-10" aria-label="Back 10 seconds">${icon('back', 21)}<b>10</b></button><button type="button" class="play"></button><button type="button" class="skip" data-skip="10" aria-label="Forward 10 seconds">${icon('on', 21)}<b>10</b></button></div><p class="fail" role="alert" hidden>The sound couldn’t load. You can read the call below.</p></div></div>
<div class="book"><div class="bh"><div><small>Captured as they speak</small><strong>Booking details</strong></div><span class="bi">${icon('cal', 17)}</span></div>
${DETAILS.map(d => `<div class="row"><i>${icon(d[3], 15)}</i><span>${d[0]}</span><b>Listening…</b></div>`).join('')}
<div class="end"><i>${icon('clock')}</i><div><b>Waiting for confirmation</b>Ready for the calendar and customer confirmation</div></div></div></div></div>
<details><summary>Read the full transcript</summary><ol>${LINES.map(l => `<li><b>${l[1] ? esc(name) : 'Caller'}</b>${esc(l[2])}</li>`).join('')}</ol></details></div>`;
      const $ = s => root.querySelector(s), audio = $('audio'), all = $('.all'), seek = $('.seek'), play = $('.play');
      let shown = -1, frame = 0;
      const draw = () => {
        const t = Math.min(LENGTH, audio.currentTime || 0);
        $('.time span').textContent = `${clock(t)} / ${clock(LENGTH)}`;
        seek.value = t;
        seek.style.setProperty('--p', `${(t / LENGTH) * 100}%`);
        seek.setAttribute('aria-valuetext', `${clock(t)} of ${clock(LENGTH)}`);
        const at = LINES.findLastIndex ? LINES.findLastIndex(l => t >= l[0]) : LINES.filter(l => t >= l[0]).length - 1;
        if (at !== shown) {
          shown = at;
          const [, agent, text] = LINES[at];
          $('.line').innerHTML = `<div class="${agent ? 'agent' : 'caller'}"><p class="name"><i>${icon(agent ? 'phone' : 'user', 13)}</i>${agent ? esc(name) : 'Caller'}</p><p class="said">${esc(text)}</p></div>`;
        }
        root.querySelectorAll('.row').forEach((row, i) => {
          const got = t >= DETAILS[i][2];
          if (row.classList.contains('got') === got) return;
          row.classList.toggle('got', got);
          row.querySelector('b').textContent = got ? DETAILS[i][1] : 'Listening…';
        });
        const done = t >= CONFIRMED;
        if (all.classList.contains('done') !== done) {
          all.classList.toggle('done', done);
          $('.end b').textContent = done ? 'Booking confirmed' : 'Waiting for confirmation';
          $('.end i').innerHTML = icon(done ? 'check' : 'clock');
          $('.bi').innerHTML = icon(done ? 'tick' : 'cal', 17);
        }
      };
      const tick = () => { draw(); frame = audio.paused ? 0 : requestAnimationFrame(tick); };
      const state = () => {
        const on = !audio.paused && !audio.ended;
        all.classList.toggle('playing', on);
        play.setAttribute('aria-label', on ? 'Pause example call' : 'Play example call');
        play.innerHTML = on ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="5" y="4" width="5" height="16" rx="1"/><rect x="14" y="4" width="5" height="16" rx="1"/></svg>'
          : '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style="margin-left:3px"><path d="M6 3v18l15-9z"/></svg>';
        if (on && !frame) tick(); else draw();
      };
      const failed = () => { $('.fail').hidden = false; $('details').open = true; state(); };
      const start = () => { document.querySelectorAll('video').forEach(v => { if (!v.muted) v.pause(); }); if (audio.ended || audio.currentTime >= LENGTH - 0.1) audio.currentTime = 0; audio.play().catch(e => { if (e.name !== 'AbortError' && e.name !== 'NotAllowedError') failed(); }); };
      this.play = start;
      play.addEventListener('click', () => (audio.paused ? start() : audio.pause()));
      root.querySelectorAll('.skip').forEach(b => b.addEventListener('click', () => { audio.currentTime = Math.max(0, Math.min(LENGTH, audio.currentTime + Number(b.dataset.skip))); draw(); }));
      seek.addEventListener('input', () => { audio.currentTime = Number(seek.value); draw(); });
      for (const e of ['play', 'pause', 'ended']) audio.addEventListener(e, state);
      audio.addEventListener('seeked', draw);
      audio.addEventListener('error', failed);
      audio.src = this.getAttribute('src') || 'assets/booking-call.mp3';
      this.stop = () => audio.pause();
      state();
      this.listen();
    }
    disconnectedCallback() {
      this.stop?.();
      if (this.off) this.off();
    }
    /** The site's own "Hear it in action" buttons send this event. */
    listen() {
      const event = this.getAttribute('play-on');
      if (!event) return;
      const go = () => this.play();
      window.addEventListener(event, go);
      this.off = () => window.removeEventListener(event, go);
    }
  }
  customElements.define('booking-call', BookingCall);
})();
