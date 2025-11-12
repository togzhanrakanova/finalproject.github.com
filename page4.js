$(document).ready(function () {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  $("#password").on("input", function () {
    const val = $(this).val();
    const strengthText = $("#passwordStrength");

    if (val.length < 6) {
      strengthText.text("Weak 🔴").css("color", "#de90a2ff");
    } else if (val.length < 10) {
      strengthText.text("Medium 🟠").css("color", "#a84d67ff");
    } else {
      strengthText.text("Strong 🟢").css("color", "#4caf50");
    }
  });
  $("#registerForm").on("submit", function (e) {
    e.preventDefault();

    let valid = true;
    const name = $("#name").val().trim();
    const email = $("#email").val().trim();
    const password = $("#password").val();
    const confirmPassword = $("#confirmPassword").val();

    if (!name) {
      $("#name").addClass("is-invalid");
      valid = false;
    } else {
      $("#name").removeClass("is-invalid");
    }

    if (!emailRegex.test(email)) {
      $("#email").addClass("is-invalid");
      valid = false;
    } else {
      $("#email").removeClass("is-invalid");
    }

    if (!password) {
      $("#password").addClass("is-invalid");
      valid = false;
    } else {
      $("#password").removeClass("is-invalid");
    }

    if (password !== confirmPassword || !confirmPassword) {
      $("#confirmPassword").addClass("is-invalid");
      valid = false;
    } else {
      $("#confirmPassword").removeClass("is-invalid");
    }

    if (valid) {
      showAlert(`Welcome, ${name}! Registration successful 🎉`, "success");
      this.reset();
      $("#passwordStrength").text("");
    } else {
      showAlert("Please fix the errors before submitting ❌", "danger");
    }
  });

  $("input").on("input", function () {
    $(this).removeClass("is-invalid");
  });

  function showAlert(message, type) {
    const alertHTML = `
      <div class="alert alert-${type} alert-dismissible fade show mt-3" role="alert">
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
      </div>`;
    $("#alertPlaceholder").html(alertHTML);
  }
});
