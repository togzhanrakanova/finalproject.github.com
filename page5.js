$(document).ready(function () {
  let galleryItems = [
    { src: "money.jpeg", category: "finance" },
    { src: "1001.jpeg", category: "study" },
    { src: "travel.jpeg", category: "travel" },
    { src: "finance.jpeg", category: "finance" },
  ];

  function renderGallery(filter = "all") {
    $("#gallery").fadeOut(200, function () {
      $(this).empty();

      let filtered = galleryItems.filter(
        (item) => filter === "all" || item.category === filter
      );
      filtered.forEach((item, index) => {
        $(this).append(`
          <div class="col-md-3 col-sm-6 gallery-item" data-category="${item.category}">
            <div class="card p-2">
              <img src="${item.src}" class="card-img-top gallery-img" data-index="${index}">
              <button class="delete-btn">Delete</button>
            </div>
          </div>
        `);
      });

      $(this).fadeIn(400);
    });
  }

  renderGallery();
  $(".filter-btn").click(function () {
    $(".filter-btn").removeClass("active");
    $(this).addClass("active");
    const filter = $(this).data("filter");
    renderGallery(filter);
  });
  $("#add-btn").click(function () {
    let url = prompt("Enter image URL:");
    if (!url) return;
    let category = prompt(
      "Enter category (finance, study, travel):"
    ).toLowerCase();
    if (!["finance", "study", "travel"].includes(category)) {
      alert("Invalid category!");
      return;
    }
    galleryItems.push({ src: url, category });
    renderGallery($(".filter-btn.active").data("filter"));
  });

  $(document).on("click", ".delete-btn", function () {
    const index = $(this).closest(".gallery-item").index();
    galleryItems.splice(index, 1);
    $(this)
      .closest(".gallery-item")
      .fadeOut(300, function () {
        $(this).remove();
      });
  });

  let currentIndex = 0;

  $(document).on("click", ".gallery-img", function () {
    const imgs = $(".gallery-img");
    currentIndex = imgs.index(this);
    showLightbox($(this).attr("src"));
  });

  function showLightbox(src) {
    $("#lightbox-img").attr("src", src);
    $("#lightbox").fadeIn(400);
  }

  function hideLightbox() {
    $("#lightbox").fadeOut(400);
  }

  $(".close").click(hideLightbox);

  $(".next").click(() => navigate(1));
  $(".prev").click(() => navigate(-1));

  function navigate(direction) {
    const imgs = $(".gallery-img");
    currentIndex = (currentIndex + direction + imgs.length) % imgs.length;
    $("#lightbox-img").fadeOut(200, function () {
      $(this).attr("src", $(imgs[currentIndex]).attr("src")).fadeIn(200);
    });
  }

  $(window).click((e) => {
    if ($(e.target).is("#lightbox")) hideLightbox();
  });
});
