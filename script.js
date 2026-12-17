const VIDEOS = {
  parents: [
    { title: "От мамы и папы", link: "" },
  ],
  friends: [
    { title: "От лучшей подруги Веры", link: "videos/vera-2.mp4" },
    { title: "От друга Адиля", link: "videos/adil-2.mp4" },
    { title: "От подруги Даши", link: "videos/dasha.mp4" },
    { title: "От подруги Сабины", link: "videos/sabina.mp4" },
    { title: "От друга Николая", link: "videos/nikolay-2.mp4" },
    { title: "От друга Никиты", link: "videos/nikita-2.mp4" },
    { title: "От подруги Златы", link: "videos/zlata-2.mp4" },
    { title: "От друга Алима", link: "videos/alim.mp4" },
    { title: "От друга Мадияра", link: "videos/madiyar.mp4" },
  ],
  siblings: [
    { title: "От Дили, Руслана и Холли", link: "videos/dilya.mp4" },
  ]
};

const MY_VIDEO = "videos/artem-3.mp4";

function driveId(link) {
  const m = String(link).match(/\/d\/([\w-]+)|[?&]id=([\w-]+)/);
  return m ? (m[1] || m[2]) : "";
}

function localVideo(src, title) {
  const wrap = document.createElement("div");
  wrap.className = "player";

  const video = document.createElement("video");
  video.src = src;
  video.poster = src.replace(/\.mp4$/, ".jpg");
  video.preload = "none";
  video.title = title;

  const button = document.createElement("button");
  button.type = "button";
  button.className = "play-button";
  button.setAttribute("aria-label", "Смотреть: " + title);
  button.textContent = "▶";

  // Одно нажатие: видео сразу играет на весь экран
  button.addEventListener("click", () => {
    video.controls = true;
    button.hidden = true;
    video.play();
    if (video.requestFullscreen) video.requestFullscreen().catch(() => {});
    else if (video.webkitEnterFullscreen) video.webkitEnterFullscreen();
  });
  video.addEventListener("play", () => {
    button.hidden = true;
    document.querySelectorAll("video").forEach(v => { if (v !== video) v.pause(); });
  });
  video.addEventListener("ended", () => {
    if (document.fullscreenElement === video) document.exitFullscreen();
    else if (video.webkitDisplayingFullscreen) video.webkitExitFullscreen();
    button.hidden = false;
  });

  wrap.append(video, button);
  return wrap;
}

const isFile = link => /\.mp4$/i.test(link);

document.addEventListener("DOMContentLoaded", () => {
  const prepare = list => list
    .map(v => ({ ...v, driveId: driveId(v.link) }))
    .filter(v => v.driveId || isFile(v.link));

  const categories = {
    parents: { title: "От родителей", kicker: "С любовью, от самых близких", videos: prepare(VIDEOS.parents) },
    friends: { title: "От друзей", kicker: "С любовью и огромной улыбкой", videos: prepare(VIDEOS.friends) },
    siblings: { title: "От братьев и сестёр", kicker: "Семейное тепло и секреты", videos: prepare(VIDEOS.siblings) }
  };

  const categoryButtons = document.querySelectorAll(".video-category");
  const titleElement = document.getElementById("video-category-title");
  const kickerElement = document.getElementById("video-category-kicker");
  const videoGrid = document.getElementById("video-grid");

  function createVideoCard(video) {
    const card = document.createElement("article");
    card.className = "video-card";
    const frame = document.createElement("div");
    frame.className = "drive-frame";

    if (isFile(video.link)) {
      frame.className = "file-frame";
      frame.appendChild(localVideo(video.link, video.title));
    } else {
      const iframe = document.createElement("iframe");
      iframe.src = `https://drive.google.com/file/d/${encodeURIComponent(video.driveId)}/preview`;
      iframe.title = video.title || "Видеопоздравление";
      iframe.allow = "autoplay; fullscreen; picture-in-picture";
      iframe.allowFullscreen = true;
      iframe.loading = "lazy";
      frame.appendChild(iframe);
    }

    const caption = document.createElement("div");
    caption.className = "video-caption";
    const handwritten = document.createElement("p");
    handwritten.className = "handwritten";
    handwritten.textContent = video.description || "С любовью ♡";
    const heading = document.createElement("h4");
    heading.textContent = video.title || "Особенное поздравление";
    caption.append(handwritten, heading);
    card.append(frame, caption);
    return card;
  }

  function showCategory(categoryName) {
    const category = categories[categoryName];
    if (!category) return;

    categoryButtons.forEach(button => {
      const active = button.dataset.category === categoryName;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });

    titleElement.textContent = category.title;
    kickerElement.textContent = category.kicker;
    videoGrid.replaceChildren();

    if (category.videos.length === 0) {
      const empty = document.createElement("div");
      empty.className = "video-empty";
      empty.textContent = "Здесь скоро появятся видеопоздравления. Немного терпения — для тебя готовят кое-что особенное. ♡";
      videoGrid.appendChild(empty);
      return;
    }
    category.videos.forEach(video => videoGrid.appendChild(createVideoCard(video)));
  }

  categoryButtons.forEach(button => {
    button.addEventListener("click", () => showCategory(button.dataset.category));
  });

  const menuToggle = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".nav");
  if (menuToggle && navigation) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navigation.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.textContent = isOpen ? "✕" : "☰";
    });
    navigation.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        navigation.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
      });
    });
  }

  const filled = Object.keys(categories).filter(k => categories[k].videos.length);
  categoryButtons.forEach(button => {
    if (filled.length) button.style.display = filled.includes(button.dataset.category) ? "" : "none";
  });

  const myId = driveId(MY_VIDEO);
  const box = document.getElementById("my-video");
  if (box && isFile(MY_VIDEO)) {
    box.classList.add("file");
    box.appendChild(localVideo(MY_VIDEO, "Моё поздравление"));
    box.hidden = false;
  } else if (myId && box) {
    const iframe = document.createElement("iframe");
    iframe.src = `https://drive.google.com/file/d/${myId}/preview`;
    iframe.title = "Моё поздравление";
    iframe.allow = "autoplay; fullscreen";
    iframe.allowFullscreen = true;
    box.appendChild(iframe);
    box.hidden = false;
  }

  showCategory(filled[0] || "parents");
});


// ── Фоновая музыка ──────────────────────────────────────────
// Положи mp3 в папку music/ и впиши путь, например "music/song.mp3".
// Пока пусто, кнопка музыки не показывается.
const MUSIC = "music/song.mp3";

(function () {
  if (!MUSIC) return;

  const audio = new Audio(MUSIC);
  audio.loop = true;
  audio.preload = "none";
  audio.volume = 0.35;

  const button = document.createElement("button");
  button.type = "button";
  button.className = "music-toggle";
  button.textContent = "♪";

  let started = false;   // музыка уже запускалась
  let muted = false;     // человек сам выключил её кнопкой

  const videoPlaying = () =>
    Array.from(document.querySelectorAll("video")).some(v => !v.paused && !v.ended);

  function render() {
    const on = !audio.paused;
    button.classList.toggle("off", !on);
    button.setAttribute("aria-label", on ? "Выключить музыку" : "Включить музыку");
    button.setAttribute("aria-pressed", String(on));
  }

  function play() {
    if (muted || videoPlaying() || document.hidden) return;
    const p = audio.play();
    if (p && p.catch) p.catch(() => {});
  }

  // Первое касание на странице запускает музыку (браузеры не разрешают раньше)
  function firstGesture(e) {
    if (started) return;
    if (e.target.closest && e.target.closest(".music-toggle")) return;
    started = true;
    play();
  }
  ["pointerdown", "touchend", "keydown", "click"].forEach(t =>
    document.addEventListener(t, firstGesture, { passive: true })
  );

  button.addEventListener("click", () => {
    started = true;
    if (!audio.paused) {
      muted = true;
      audio.pause();
    } else {
      muted = false;
      play();
    }
    render();
  });

  audio.addEventListener("play", render);
  audio.addEventListener("pause", render);

  // Видео включилось: музыка на паузу. Видео закончилось или остановлено: музыка дальше.
  document.addEventListener("play", e => {
    if (e.target.tagName === "VIDEO") audio.pause();
  }, true);
  ["pause", "ended"].forEach(t =>
    document.addEventListener(t, e => {
      if (e.target.tagName === "VIDEO" && started) play();
    }, true)
  );

  // Телефон заблокирован или вкладка скрыта: пауза, потом продолжить
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) audio.pause();
    else if (started) play();
  });

  document.body.appendChild(button);
  render();
})();
