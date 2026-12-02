(function () {
  "use strict";

  document.documentElement.classList.add("js-enabled");

  /* ------------------------------------------------------------------------
     Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  var toggleBtn = document.querySelector("[data-nav-toggle]");
  var mobileMenu = document.querySelector("[data-nav-mobile]");

  if (toggleBtn && mobileMenu) {
    var setMenuState = function (isOpen) {
      toggleBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
      toggleBtn.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
      );
      mobileMenu.classList.toggle("is-open", isOpen);
      mobileMenu.hidden = !isOpen;
    };

    toggleBtn.addEventListener("click", function () {
      var expanded = toggleBtn.getAttribute("aria-expanded") === "true";
      setMenuState(!expanded);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && mobileMenu.classList.contains("is-open")) {
        setMenuState(false);
        toggleBtn.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 900 && mobileMenu.classList.contains("is-open")) {
        setMenuState(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     Lightweight Scroll Reveal (Respects prefers-reduced-motion)
     ------------------------------------------------------------------------ */
  var revealElements = document.querySelectorAll(".reveal");
  var prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (revealElements.length > 0) {
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      revealElements.forEach(function (el) {
        el.classList.add("is-visible");
      });
    } else {
      var observer = new IntersectionObserver(
        function (entries, obs) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              obs.unobserve(entry.target);
            }
          });
        },
        {
          threshold: 0.08,
          rootMargin: "0px 0px -24px 0px",
        }
      );

      revealElements.forEach(function (el) {
        observer.observe(el);
      });
    }
  }

  /* ------------------------------------------------------------------------
     Contact Form Validation & Submission
     ------------------------------------------------------------------------ */
  var contactForm = document.querySelector("[data-contact-form]");
  if (contactForm) {
    var statusEl = contactForm.querySelector("[data-form-status]");
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    var clearFieldError = function (field) {
      var errEl = contactForm.querySelector('[data-error-for="' + field.id + '"]');
      if (errEl) {
        errEl.textContent = "";
      }
      field.removeAttribute("aria-invalid");
    };

    var setFieldError = function (field, msg) {
      var errEl = contactForm.querySelector('[data-error-for="' + field.id + '"]');
      if (errEl) {
        errEl.textContent = msg;
      }
      field.setAttribute("aria-invalid", "true");
    };

    var showStatus = function (type, message) {
      if (!statusEl) return;
      statusEl.hidden = false;
      statusEl.className = "form-status form-status--" + type;
      statusEl.textContent = message;
    };

    ["contact-name", "contact-email", "contact-subject", "contact-message"].forEach(
      function (id) {
        var el = document.getElementById(id);
        if (el) {
          el.addEventListener("input", function () {
            clearFieldError(el);
          });
        }
      }
    );

    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();

      var nameField = document.getElementById("contact-name");
      var emailField = document.getElementById("contact-email");
      var subjectField = document.getElementById("contact-subject");
      var messageField = document.getElementById("contact-message");

      var valid = true;

      if (!nameField.value.trim() || nameField.value.trim().length < 2) {
        setFieldError(nameField, "Please enter your name (at least 2 characters).");
        valid = false;
      } else {
        clearFieldError(nameField);
      }

      if (!emailPattern.test(emailField.value.trim())) {
        setFieldError(emailField, "Please enter a valid email address.");
        valid = false;
      } else {
        clearFieldError(emailField);
      }

      if (!subjectField.value.trim()) {
        setFieldError(subjectField, "Please enter a subject.");
        valid = false;
      } else {
        clearFieldError(subjectField);
      }

      if (!messageField.value.trim() || messageField.value.trim().length < 10) {
        setFieldError(
          messageField,
          "Please include a short message (at least 10 characters)."
        );
        valid = false;
      } else {
        clearFieldError(messageField);
      }

      if (!valid) {
        showStatus("error", "Please review the highlighted fields before sending.");
        return;
      }

      var endpoint = (contactForm.getAttribute("data-endpoint") || "").trim();
      var recipient = contactForm.getAttribute("data-recipient") || "";

      if (endpoint) {
        var submitBtn = contactForm.querySelector('button[type="submit"]');
        if (submitBtn) submitBtn.disabled = true;

        fetch(endpoint, {
          method: "POST",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: nameField.value.trim(),
            email: emailField.value.trim(),
            subject: subjectField.value.trim(),
            message: messageField.value.trim(),
          }),
        })
          .then(function (response) {
            if (response.ok) {
              contactForm.reset();
              showStatus(
                "success",
                "Thank you for reaching out. Your message has been sent."
              );
            } else {
              throw new Error("Form service returned an error.");
            }
          })
          .catch(function () {
            showStatus(
              "error",
              "Unable to send via the form service right now. Please email directly using the address on this page."
            );
          })
          .finally(function () {
            if (submitBtn) submitBtn.disabled = false;
          });
      } else if (recipient) {
        var mailtoSubject = encodeURIComponent(subjectField.value.trim());
        var mailtoBody = encodeURIComponent(
          "Name: " +
            nameField.value.trim() +
            "\nEmail: " +
            emailField.value.trim() +
            "\n\n" +
            messageField.value.trim()
        );
        window.location.href =
          "mailto:" + recipient + "?subject=" + mailtoSubject + "&body=" + mailtoBody;
        showStatus(
          "success",
          "Opening your default email client with a pre-filled message to " +
            recipient +
            "."
        );
      }
    });
  }
})();
