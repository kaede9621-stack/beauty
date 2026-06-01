(function () {
  var hero = document.querySelector(".hero");
  var heroVideo = document.querySelector("[data-hero-video]");
  var playButton = document.querySelector("[data-toggle-play]");
  var soundButton = document.querySelector("[data-toggle-sound]");

  if (hero) {
    hero.classList.add("is-playing");
    hero.classList.add("is-muted");
  }

  if (heroVideo) {
    heroVideo.addEventListener("error", function () {
      hero.classList.add("has-video-fallback");
    });

    heroVideo.play().catch(function () {
      hero.classList.add("is-paused");
      hero.classList.remove("is-playing");
    });
  }

  if (playButton && hero) {
    playButton.addEventListener("click", function () {
      var shouldPause = !hero.classList.contains("is-paused");

      if (heroVideo) {
        if (shouldPause) {
          heroVideo.pause();
        } else {
          heroVideo.play().catch(function () {});
        }
      }

      hero.classList.toggle("is-paused", shouldPause);
      hero.classList.toggle("is-playing", !shouldPause);
      playButton.setAttribute(
        "aria-label",
        hero.classList.contains("is-paused") ? "Play animation" : "Pause animation"
      );
    });
  }

  if (soundButton && hero) {
    soundButton.addEventListener("click", function () {
      var muted = !hero.classList.contains("is-muted");

      if (heroVideo) {
        heroVideo.muted = muted;
      }

      hero.classList.toggle("is-muted", muted);
      soundButton.setAttribute(
        "aria-label",
        hero.classList.contains("is-muted") ? "Unmute sound" : "Mute sound"
      );
    });
  }

  var activeEmotion = 0;
  var emotionCarousel = document.querySelector("[data-emotion-carousel]");
  var emotionTrack = document.querySelector("[data-emotion-track]");
  var emotionSlides = emotionTrack ? emotionTrack.querySelectorAll(".carousel__stage") : [];
  var progress = document.querySelector("[data-carousel-progress]");
  var emotionTimer;

  function updateEmotion(index) {
    if (!emotionSlides.length || !emotionTrack) return;

    activeEmotion = (index + emotionSlides.length) % emotionSlides.length;
    emotionTrack.style.transform = "translateX(" + activeEmotion * -100 + "%)";

    Array.prototype.forEach.call(emotionSlides, function (slide, slideIndex) {
      slide.classList.toggle("is-active", slideIndex === activeEmotion);
      slide.setAttribute("aria-hidden", slideIndex === activeEmotion ? "false" : "true");
    });

    if (progress) {
      Array.prototype.forEach.call(progress.children, function (dot, dotIndex) {
        dot.classList.toggle("is-active", dotIndex === activeEmotion);
      });
    }
  }

  function restartEmotionTimer() {
    clearInterval(emotionTimer);
    emotionTimer = setInterval(function () {
      updateEmotion(activeEmotion + 1);
    }, 3600);
  }

  if (progress && emotionSlides.length) {
    Array.prototype.forEach.call(emotionSlides, function (_, index) {
      var button = document.createElement("button");
      button.type = "button";
      button.setAttribute("aria-label", "Show emotion " + (index + 1));
      button.addEventListener("click", function () {
        updateEmotion(index);
        restartEmotionTimer();
      });
      progress.appendChild(button);
    });
  }

  var prev = document.querySelector("[data-carousel-prev]");
  var next = document.querySelector("[data-carousel-next]");

  if (prev) {
    prev.addEventListener("click", function () {
      updateEmotion(activeEmotion - 1);
      restartEmotionTimer();
    });
  }

  if (next) {
    next.addEventListener("click", function () {
      updateEmotion(activeEmotion + 1);
      restartEmotionTimer();
    });
  }

  updateEmotion(0);
  restartEmotionTimer();

  if (emotionCarousel) {
    emotionCarousel.addEventListener("mouseenter", function () {
      clearInterval(emotionTimer);
    });
    emotionCarousel.addEventListener("mouseleave", restartEmotionTimer);
  }

  var categoryTrack = document.querySelector("[data-category-track]");
  var categoryPrev = document.querySelector("[data-category-prev]");
  var categoryNext = document.querySelector("[data-category-next]");
  var categorySlides = categoryTrack ? categoryTrack.querySelectorAll(".category-card") : [];
  var categoryProgress = document.querySelector("[data-category-progress]");
  var activeCategory = 0;
  var categoryTimer;

  function updateCategory(index) {
    if (!categoryTrack || !categorySlides.length) return;

    activeCategory = (index + categorySlides.length) % categorySlides.length;
    var target = categorySlides[activeCategory];
    categoryTrack.scrollTo({
      left: target.offsetLeft,
      behavior: "smooth"
    });

    Array.prototype.forEach.call(categorySlides, function (slide, slideIndex) {
      slide.classList.toggle("is-active", slideIndex === activeCategory);
    });

    if (categoryProgress) {
      Array.prototype.forEach.call(categoryProgress.children, function (dot, dotIndex) {
        dot.classList.toggle("is-active", dotIndex === activeCategory);
      });
    }
  }

  function restartCategoryTimer() {
    clearInterval(categoryTimer);
    categoryTimer = setInterval(function () {
      updateCategory(activeCategory + 1);
    }, 3000);
  }

  if (categoryProgress && categorySlides.length) {
    Array.prototype.forEach.call(categorySlides, function (_, index) {
      var button = document.createElement("button");
      button.type = "button";
      button.setAttribute("aria-label", "Show category " + (index + 1));
      button.addEventListener("click", function () {
        updateCategory(index);
        restartCategoryTimer();
      });
      categoryProgress.appendChild(button);
    });
  }

  if (categoryPrev) {
    categoryPrev.addEventListener("click", function () {
      updateCategory(activeCategory - 1);
      restartCategoryTimer();
    });
  }

  if (categoryNext) {
    categoryNext.addEventListener("click", function () {
      updateCategory(activeCategory + 1);
      restartCategoryTimer();
    });
  }

  if (categoryTrack) {
    categoryTrack.addEventListener("mouseenter", function () {
      clearInterval(categoryTimer);
    });
    categoryTrack.addEventListener("mouseleave", restartCategoryTimer);
  }

  updateCategory(0);
  restartCategoryTimer();

  var revealItems = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.16 }
    );

    Array.prototype.forEach.call(revealItems, function (item) {
      observer.observe(item);
    });
  } else {
    Array.prototype.forEach.call(revealItems, function (item) {
      item.classList.add("is-visible");
    });
  }
})();
