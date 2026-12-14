
/* =========================================
   OUR LITTLE STORY — ADELE
   Video greetings & website interactions
   ========================================= */

document.addEventListener("DOMContentLoaded", () => {
  const categories = {
    parents: {
      title: "От родителей",
      kicker: "С любовью, от самых близких",
      videos: [
        // Пример:
        // {
        //   title: "Поздравление от мамы и папы",
        //   description: "Самые родные слова",
        //   driveId: "ВСТАВЬ_ID_ВИДЕО"
        // }
      ]
    },

    friends: {
      title: "От друзей",
      kicker: "С любовью и огромной улыбкой",
      videos: []
    },

    siblings: {
      title: "От братьев и сестёр",
      kicker: "Семейное тепло и секреты",
      videos: []
    },

    mine: {
      title: "От Артёма",
      kicker: "Самое личное — напоследок",
      videos: [
        // Сюда добавим твоё личное видео.
      ]
    }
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

    if (video.driveId) {
      const iframe = document.createElement("iframe");

      iframe.src =
        `https://drive.google.com/file/d/${encodeURIComponent(video.driveId)}/preview`;

      iframe.title = video.title || "Видеопоздравление";
      iframe.allow = "autoplay; fullscreen; picture-in-picture";
      iframe.allowFullscreen = true;
      iframe.loading = "lazy";

      frame.appendChild(iframe);
    } else {
      const placeholder = document.createElement("div");
      placeholder.className = "video-placeholder";

      const play = document.createElement("span");
      play.className = "play-mark";
      play.textContent = "▶";

      const text = document.createElement("span");
      text.textContent = "Видео скоро появится";

      placeholder.append(play, text);
      frame.appendChild(placeholder);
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
      empty.textContent =
        categoryName === "mine"
          ? "Здесь будет твоё личное видеопоздравление для Адель. Оставим его напоследок. ♡"
          : "Здесь скоро появятся видеопоздравления. Немного терпения — для тебя готовят кое-что особенное. ♡";

      videoGrid.appendChild(empty);
      return;
    }

    category.videos.forEach(video => {
      videoGrid.appendChild(createVideoCard(video));
    });
  }

  categoryButtons.forEach(button => {
    button.addEventListener("click", () => {
      showCategory(button.dataset.category);
    });
  });

  // Мобильное меню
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

  // Начальная категория
  showCategory("parents");
});
