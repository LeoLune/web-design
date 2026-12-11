/* =========================================================
   main.js
   1) 햄버거 메뉴 열기/닫기
   2) 추천 브랜드 필터 (전체 / 스트리트 / 캐주얼 / 베이직)
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {
  /* -------------------------------------------------------
     1. 햄버거 메뉴
     - 버튼을 누르면 .menu-panel 에 is-open 클래스를 붙였다 뗐다 합니다.
     - 메뉴 링크 클릭, ESC 키, 메뉴 바깥 클릭 시 자동으로 닫힙니다.
     ------------------------------------------------------- */
  const menuToggle = document.querySelector(".menu-toggle");
  const menuPanel = document.getElementById("menu-panel");
  const menuIcon = menuToggle.querySelector("use");

  function openMenu() {
    menuPanel.classList.add("is-open");
    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "메뉴 닫기");
    menuIcon.setAttribute("href", "#icon-close"); // 아이콘을 X 로 변경
    // 모바일에서만 뒤 화면 스크롤 잠금
    if (window.innerWidth < 768) document.body.classList.add("is-menu-open");
  }

  function closeMenu() {
    menuPanel.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "메뉴 열기");
    menuIcon.setAttribute("href", "#icon-menu");
    document.body.classList.remove("is-menu-open");
  }

  menuToggle.addEventListener("click", function () {
    if (menuPanel.classList.contains("is-open")) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  // 메뉴 안의 링크를 누르면 닫기
  menuPanel.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", closeMenu);
  });

  // ESC 키로 닫기
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closeMenu();
  });

  // 헤더 바깥을 클릭하면 닫기
  document.addEventListener("click", function (event) {
    if (!event.target.closest(".header")) closeMenu();
  });

  /* -------------------------------------------------------
     2. 추천 브랜드 필터
     - 칩의 data-filter 값과 카드의 data-category 값을 비교해
       일치하지 않는 카드는 hidden 처리합니다.
     - 보이는 카드 개수를 "총 N개 브랜드"에 표시합니다.
     ------------------------------------------------------- */
  const chips = document.querySelectorAll(".filter__chip");
  const cards = document.querySelectorAll(".brand-card");
  const countEl = document.getElementById("brand-count");
  const emptyEl = document.getElementById("brands-empty");

  function applyFilter(filter) {
    let visibleCount = 0;

    cards.forEach(function (card) {
      const isMatch = filter === "all" || card.dataset.category === filter;
      card.hidden = !isMatch;
      if (isMatch) visibleCount++;
    });

    countEl.textContent = visibleCount;
    emptyEl.hidden = visibleCount !== 0;
  }

  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      // 모든 칩의 선택 상태 해제 후, 누른 칩만 선택
      chips.forEach(function (item) {
        item.classList.remove("is-active");
        item.setAttribute("aria-pressed", "false");
      });
      chip.classList.add("is-active");
      chip.setAttribute("aria-pressed", "true");

      applyFilter(chip.dataset.filter);
    });
  });

  // 처음 로딩 시 카드 개수 표시
  applyFilter("all");
});

/* -------------------------------------------------------
   3. 검색 버튼 : 누르면 "준비중입니다!" 팝업 표시
   - 모든 페이지 헤더의 .search-btn 버튼에 적용됩니다.
   - 문구를 바꾸려면 alert('...') 안의 글자만 수정하세요.
   ------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll(".search-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      alert("준비중입니다!");
    });
  });
});
