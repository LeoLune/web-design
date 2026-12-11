/* =========================================================
   login.js
   1) 비밀번호 보기 / 숨기기
   2) 로그인 폼 입력값 검사 (이메일 형식, 비밀번호 8자 이상)
   ※ 이 페이지는 화면(UI)만 구현되어 있습니다.
     실제 로그인은 회원 기능(서버)을 연결한 뒤 사용할 수 있어요.
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {
  /* -------------------------------------------------------
     1. 비밀번호 보기 / 숨기기
     ------------------------------------------------------- */
  const passwordInput = document.getElementById("login-password");
  const toggleBtn = document.getElementById("password-toggle");
  const toggleIcon = toggleBtn.querySelector("use");

  toggleBtn.addEventListener("click", function () {
    const isHidden = passwordInput.type === "password";
    passwordInput.type = isHidden ? "text" : "password";
    toggleIcon.setAttribute("href", isHidden ? "#icon-eye-off" : "#icon-eye");
    toggleBtn.setAttribute(
      "aria-label",
      isHidden ? "비밀번호 숨기기" : "비밀번호 보기",
    );
    toggleBtn.setAttribute("aria-pressed", String(isHidden));
  });

  /* -------------------------------------------------------
     2. 입력값 검사
     - 로그인 버튼을 누르면 검사하고, 오류가 있으면 칸 아래에 안내 문구를 보여줍니다.
     - 오류가 난 뒤에는 입력할 때마다 다시 검사해 바로 문구를 지워줍니다.
     ------------------------------------------------------- */
  const form = document.getElementById("login-form");
  const emailInput = document.getElementById("login-email");
  const statusEl = document.getElementById("login-status");

  // 각 칸의 검사 규칙 : 문제가 있으면 안내 문구, 없으면 빈 문자열을 돌려줍니다.
  function checkEmail(value) {
    if (!value.trim()) return "이메일을 입력해 주세요.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()))
      return "이메일 형식을 확인해 주세요.";
    return "";
  }

  function checkPassword(value) {
    if (!value) return "비밀번호를 입력해 주세요.";
    if (value.length < 8) return "비밀번호는 8자 이상이에요.";
    return "";
  }

  // 검사 결과를 화면에 표시
  function showResult(input, message) {
    const field = input.closest(".field");
    const errorEl = document.getElementById(input.id + "-error");
    errorEl.textContent = message;
    field.classList.toggle("is-error", message !== "");
    input.setAttribute("aria-invalid", String(message !== ""));
    return message === "";
  }

  function validateEmail() {
    return showResult(emailInput, checkEmail(emailInput.value));
  }

  function validatePassword() {
    return showResult(passwordInput, checkPassword(passwordInput.value));
  }

  // 이미 오류가 표시된 칸만 입력 중에 다시 검사
  emailInput.addEventListener("input", function () {
    if (emailInput.closest(".field").classList.contains("is-error"))
      validateEmail();
  });
  passwordInput.addEventListener("input", function () {
    if (passwordInput.closest(".field").classList.contains("is-error"))
      validatePassword();
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    statusEl.hidden = true;

    const isEmailOk = validateEmail();
    const isPasswordOk = validatePassword();

    // 첫 번째 오류 칸으로 커서 이동
    if (!isEmailOk) {
      emailInput.focus();
      return;
    }
    if (!isPasswordOk) {
      passwordInput.focus();
      return;
    }

    // 실제 로그인 대신 안내 문구 표시 (회원 기능 연결 시 이 부분을 교체하세요)
    statusEl.textContent =
      "입력 확인 완료! 현재는 로그인 화면 데모로, 실제 로그인은 회원 기능 연결 후 사용할 수 있어요.";
    statusEl.hidden = false;
  });

  /* -------------------------------------------------------
     3. 아직 준비 중인 링크 / 간편 로그인 버튼 안내
     ------------------------------------------------------- */
  document
    .querySelectorAll(".social__btn, .login-form__link, .login__signup-link")
    .forEach(function (el) {
      el.addEventListener("click", function (event) {
        event.preventDefault();
        statusEl.textContent =
          '"' + el.textContent.trim() + '" 기능은 준비 중이에요.';
        statusEl.hidden = false;
      });
    });
});

/* -------------------------------------------------------
   검색 버튼 : 누르면 "준비중입니다!" 팝업 표시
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
