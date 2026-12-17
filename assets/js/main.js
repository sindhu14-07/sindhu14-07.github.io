(function () {
  "use strict";

  document.documentElement.classList.add("js-enabled");

  /* ------------------------------------------------------------------------
     Sticky Header Scroll State
     ------------------------------------------------------------------------ */
  var siteHeader = document.querySelector(".site-header");
  if (siteHeader) {
    var updateHeaderScroll = function () {
      siteHeader.classList.toggle("is-scrolled", window.scrollY > 12);
    };
    window.addEventListener("scroll", updateHeaderScroll, { passive: true });
    updateHeaderScroll();
  }

  /* ------------------------------------------------------------------------
     Top Scroll Progress Bar
     ------------------------------------------------------------------------ */
  var prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!prefersReducedMotion) {
    var progressBar = document.createElement("div");
    progressBar.className = "scroll-progress";
    progressBar.setAttribute("aria-hidden", "true");
    document.body.appendChild(progressBar);

    var updateProgress = function () {
      var doc = document.documentElement;
      var maxScroll = doc.scrollHeight - window.innerHeight;
      var ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      progressBar.style.transform = "scaleX(" + ratio.toFixed(4) + ")";
    };

    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress, { passive: true });
    updateProgress();

    /* Subtle Scroll Parallax on Hero Orbs & Frame */
    var orb1 = document.querySelector(".hero__orb--1");
    var orb2 = document.querySelector(".hero__orb--2");
    var parallaxTicking = false;

    if (orb1 || orb2) {
      var applyParallax = function () {
        var y = Math.min(window.scrollY, 700);
        if (orb1) orb1.style.transform = "translate3d(" + (y * 0.04).toFixed(1) + "px, " + (y * 0.14).toFixed(1) + "px, 0)";
        if (orb2) orb2.style.transform = "translate3d(" + (-y * 0.03).toFixed(1) + "px, " + (-y * 0.1).toFixed(1) + "px, 0)";
        parallaxTicking = false;
      };
      window.addEventListener(
        "scroll",
        function () {
          if (!parallaxTicking) {
            window.requestAnimationFrame(applyParallax);
            parallaxTicking = true;
          }
        },
        { passive: true }
      );
    }
  }

  /* ------------------------------------------------------------------------
     Floating Scroll-to-Top Pill Button
     ------------------------------------------------------------------------ */
  var scrollTopBtn = document.createElement("button");
  scrollTopBtn.type = "button";
  scrollTopBtn.className = "scroll-top-btn";
  scrollTopBtn.setAttribute("aria-label", "Scroll back to top");
  scrollTopBtn.innerHTML =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" width="18" height="18"><polyline points="18 15 12 9 6 15"/></svg>';
  document.body.appendChild(scrollTopBtn);

  var toggleScrollTop = function () {
    scrollTopBtn.classList.toggle("is-visible", window.scrollY > 360);
  };
  window.addEventListener("scroll", toggleScrollTop, { passive: true });
  toggleScrollTop();

  scrollTopBtn.addEventListener("click", function () {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  });

  /* ------------------------------------------------------------------------
     Hero Stacked Photo Deck
     ------------------------------------------------------------------------ */
  var photoStack = document.querySelector("[data-photo-stack]");
  if (photoStack) {
    var stackCards = Array.prototype.slice.call(
      photoStack.querySelectorAll(".photo-stack__card")
    );
    var totalCards = stackCards.length;
    var activeIndex = 0;
    var labelEl = document.querySelector("[data-stack-label]");
    var subEl = document.querySelector("[data-stack-sub]");
    var countEl = document.querySelector("[data-stack-count]");
    var prevBtn = document.querySelector("[data-stack-prev]");
    var nextBtn = document.querySelector("[data-stack-next]");
    var heroFrame = photoStack.closest(".hero__frame");
    var stackTimer = null;

    var renderStack = function () {
      stackCards.forEach(function (card, idx) {
        var pos = (idx - activeIndex + totalCards) % totalCards;
        card.setAttribute("data-pos", String(pos));
      });
      var currentCard = stackCards[activeIndex];
      if (currentCard) {
        if (labelEl) labelEl.textContent = currentCard.getAttribute("data-label") || "";
        if (subEl) subEl.textContent = currentCard.getAttribute("data-sub") || "";
      }
      if (countEl) {
        countEl.textContent = (activeIndex + 1) + " / " + totalCards;
      }
    };

    var stepStack = function (delta) {
      activeIndex = (activeIndex + delta + totalCards) % totalCards;
      renderStack();
    };

    var startAutoCycle = function () {
      if (prefersReducedMotion || totalCards < 2 || stackTimer) return;
      stackTimer = window.setInterval(function () {
        stepStack(1);
      }, 3800);
    };

    var stopAutoCycle = function () {
      if (stackTimer) {
        window.clearInterval(stackTimer);
        stackTimer = null;
      }
    };

    photoStack.addEventListener("click", function () {
      stepStack(1);
    });

    if (prevBtn) {
      prevBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        stepStack(-1);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        stepStack(1);
      });
    }

    if (heroFrame) {
      heroFrame.addEventListener("mouseenter", stopAutoCycle);
      heroFrame.addEventListener("mouseleave", startAutoCycle);
      heroFrame.addEventListener("focusin", stopAutoCycle);
      heroFrame.addEventListener("focusout", startAutoCycle);
    }

    renderStack();
    startAutoCycle();
  }

  /* ------------------------------------------------------------------------
     Ensure PDF Resume Links Download Cleanly
     ------------------------------------------------------------------------ */
  document.querySelectorAll('a[href$=".pdf"]').forEach(function (link) {
    if (!link.hasAttribute("download")) {
      link.setAttribute("download", "");
    }
  });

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
     Staggered Scroll Reveal (Respects prefers-reduced-motion)
     ------------------------------------------------------------------------ */
  document.querySelectorAll(".prose > h2, .prose > p, .prose > ul, .prose > ol, .tech-group, .contact-item, .cta-band").forEach(function (el) {
    if (!el.classList.contains("reveal")) {
      el.classList.add("reveal");
    }
  });

  var revealElements = document.querySelectorAll(".reveal");

  if (revealElements.length > 0) {
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      revealElements.forEach(function (el) {
        el.classList.add("is-visible");
      });
    } else {
      // Add subtle stagger delay for sibling cards inside grids/timelines
      document.querySelectorAll(".grid-2, .grid-3, .interest-grid, .timeline, .md-highlights ul, .md-pro-grid ul").forEach(function (group) {
        group.querySelectorAll(":scope > .reveal").forEach(function (item, idx) {
          item.style.transitionDelay = Math.min(idx * 70, 280) + "ms";
        });
      });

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
