(() => {
  const c = window.LOVE, $ = (id) => document.getElementById(id);
  const name = c.name || "my love";
  $("hello").textContent = c.name ? `${c.name}, ${c.greeting}` : c.greeting;
  $("introText").textContent = c.intro;
  $("caption").textContent = c.caption;
  $("to").textContent = `Dear ${name},`;
  c.letter.forEach((t) => { const p = document.createElement("p"); p.textContent = t; $("body").append(p); });
  $("sign").textContent = `${c.sign}\n${c.from}`;

  $("open").onclick = () => {
    $("intro").classList.add("gone");
    $("bar").hidden = false; $("music").hidden = false;
    window.replayPortrait();
  };
  $("replay").onclick = () => window.replayPortrait();
  $("read").onclick = () => { $("letter").hidden = false; $("letter").scrollTop = 0; $("close").focus(); };
  const close = () => { $("letter").hidden = true; $("read").focus(); };
  $("close").onclick = close;
  addEventListener("keydown", (e) => { if (e.key === "Escape" && !$("letter").hidden) close(); });

  // Music starts only when tapped. Without a file, a soft original chord is synthesised.
  let on = false, file, audio, gain;
  const label = () => { $("music").textContent = on ? "Pause music" : "Play music"; $("music").setAttribute("aria-pressed", on); };
  function synth() {
    audio = new (window.AudioContext || window.webkitAudioContext)();
    gain = audio.createGain(); gain.gain.value = 0; gain.connect(audio.destination);
    [220, 277.18, 329.63, 415.3].forEach((f, i) => {
      const o = audio.createOscillator(), g = audio.createGain(), lfo = audio.createOscillator(), depth = audio.createGain();
      o.frequency.value = f; g.gain.value = 0.025; lfo.frequency.value = 0.07 + i * 0.033; depth.gain.value = 0.018;
      lfo.connect(depth).connect(g.gain); o.connect(g).connect(gain); o.start(); lfo.start();
    });
  }
  async function set(next) {
    on = next;
    try {
      if (c.music) { file ||= Object.assign(new Audio(c.music), { loop: true }); on ? await file.play() : file.pause(); }
      else { if (!audio) synth(); await audio.resume(); gain.gain.setTargetAtTime(on ? 1 : 0, audio.currentTime, 0.4); }
    } catch { on = false; }
    label();
  }
  $("music").onclick = () => set(!on);
  document.addEventListener("visibilitychange", () => { if (document.hidden && on) set(false); });
})();
