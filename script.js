const VIDEOS = {
  parents: [
    { title: "От мамы и папы", link: "" },
  ],
  friends: [
    { title: "От лучшей подруги Веры", link: "https://drive.google.com/file/d/1V9y8emAaRvFgjoR3LzUFHh7nPJgRdrf_/view?usp=drivesdk" },
  ],
  siblings: [
    { title: "От братьев и сестёр", link: "" },
  ]
};

const MY_VIDEO = "https://drive.google.com/file/d/1_l6jZjvrG5eFfkiHmsdtgFHK3DRhJ39r/view?usp=drivesdk";

function driveId(link) {
  const m = String(link).match(/\/d\/([\w-]+)|[?&]id=([\w-]+)/);
  return m ? (m[1] || m[2]) : "";
}

document.addEventListener("DOMContentLoaded", () => {
  const prepare = list => list
    .map(v => ({ ...v, driveId: driveId(v.link) }))
    .filter(v => v.driveId);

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

    const iframe = document.createElement("iframe");
    iframe.src = `https://drive.google.com/file/d/${encodeURIComponent(video.driveId)}/preview`;
    iframe.title = video.title || "Видеопоздравление";
    iframe.allow = "autoplay; fullscreen; picture-in-picture";
    iframe.allowFullscreen = true;
    iframe.loading = "lazy";
    frame.appendChild(iframe);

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
  if (myId && box) {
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
