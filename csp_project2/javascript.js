// Navigation functionality
document.addEventListener("DOMContentLoaded", function () {
  // Get all navigation buttons
  const navButtons = document.querySelectorAll(".nav-btn");
  const pages = document.querySelectorAll(".page");
  const mobileMenuBtn = document.querySelector(".mobile-menu-btn");
  const mobileNav = document.querySelector(".nav-mobile");

  // Handle page navigation
  function showPage(pageId) {
    // Hide all pages
    pages.forEach((page) => {
      page.classList.remove("active");
    });

    // Show selected page
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
      targetPage.classList.add("active");
    }

    // Update active navigation button
    navButtons.forEach((btn) => {
      btn.classList.remove("active");
      if (btn.dataset.page === pageId) {
        btn.classList.add("active");
      }
    });

    // Close mobile menu if open
    mobileNav.classList.remove("active");

    // Scroll to top
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Add click event listeners to navigation buttons
  navButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const pageId = this.dataset.page;
      showPage(pageId);
    });
  });

  // Mobile menu toggle
  mobileMenuBtn.addEventListener("click", function () {
    mobileNav.classList.toggle("active");

    // Toggle menu icon
    const icon = this.querySelector("i");
    if (mobileNav.classList.contains("active")) {
      icon.className = "fas fa-times";
    } else {
      icon.className = "fas fa-bars";
    }
  });

  // Close mobile menu when clicking outside
  document.addEventListener("click", function (event) {
    if (!event.target.closest(".header")) {
      mobileNav.classList.remove("active");
      const icon = mobileMenuBtn.querySelector("i");
      icon.className = "fas fa-bars";
    }
  });

  // Contact form handling
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();

      // Get form data
      const formData = new FormData(this);
      const fullName = formData.get("fullName");
      const email = formData.get("email");
      const message = formData.get("message");

      // Simple validation
      if (!fullName || !email || !message) {
        alert("Please fill in all fields.");
        return;
      }

      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        alert("Please enter a valid email address.");
        return;
      }

      // Show success message
      alert("Message was successfully submitted!");

      // Reset form
      this.reset();
    });
  }

  // Smooth scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    });
  });

  // Add loading animation to buttons
  document.querySelectorAll(".btn").forEach((button) => {
    button.addEventListener("click", function () {
      // Skip form submit buttons and navigation buttons
      if (this.type === "submit" || this.classList.contains("nav-btn")) {
        return;
      }

      const originalText = this.innerHTML;
      this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Loading...';
      this.disabled = true;

      // Reset after 2 seconds (simulate loading)
      setTimeout(() => {
        this.innerHTML = originalText;
        this.disabled = false;
      }, 2000);
    });
  });

  // Add hover effects to cards
  const cards = document.querySelectorAll(
    ".feature-card, .team-card, .contact-card"
  );
  cards.forEach((card) => {
    card.addEventListener("mouseenter", function () {
      this.style.transform = "translateY(-4px)";
    });

    card.addEventListener("mouseleave", function () {
      this.style.transform = "translateY(0)";
    });
  });

  // Intersection Observer for animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
      }
    });
  }, observerOptions);

  // Observe elements for animation
  const animatedElements = document.querySelectorAll(
    ".feature-card, .team-card, .content-card, .insight-card"
  );
  animatedElements.forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(20px)";
    el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    observer.observe(el);
  });

  // Add typing effect to hero title
  const heroTitle = document.querySelector(".hero-title");
  if (heroTitle) {
    const text = heroTitle.textContent;
    heroTitle.textContent = "";
    heroTitle.style.borderRight = "2px solid #ea580c";

    let i = 0;
    const typeWriter = () => {
      if (i < text.length) {
        heroTitle.textContent += text.charAt(i);
        i++;
        setTimeout(typeWriter, 100);
      } else {
        // Remove cursor after typing is complete
        setTimeout(() => {
          heroTitle.style.borderRight = "none";
        }, 1000);
      }
    };

    // Start typing effect after a short delay
    setTimeout(typeWriter, 500);
  }

  // Add counter animation for statistics (if any)
  function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);

    const timer = setInterval(() => {
      start += increment;
      element.textContent = Math.floor(start);

      if (start >= target) {
        element.textContent = target;
        clearInterval(timer);
      }
    }, 16);
  }

  // Initialize counters when they come into view
  const counters = document.querySelectorAll("[data-counter]");
  counters.forEach((counter) => {
    observer.observe(counter);
    counter.addEventListener("intersect", () => {
      const target = parseInt(counter.dataset.counter);
      animateCounter(counter, target);
    });
  });

  // Add parallax effect to hero section
  window.addEventListener("scroll", () => {
    const scrolled = window.pageYOffset;
    const heroSection = document.querySelector(".hero-section");

    if (heroSection) {
      const rate = scrolled * -0.5;
      heroSection.style.transform = `translateY(${rate}px)`;
    }
  });

  // Add search functionality (if needed in future)
  function initSearch() {
    const searchInput = document.getElementById("search");
    if (searchInput) {
      searchInput.addEventListener("input", function () {
        const query = this.value.toLowerCase();
        const searchableElements =
          document.querySelectorAll("[data-searchable]");

        searchableElements.forEach((element) => {
          const text = element.textContent.toLowerCase();
          const parent = element.closest(".card, .section");

          if (text.includes(query) || query === "") {
            parent.style.display = "block";
          } else {
            parent.style.display = "none";
          }
        });
      });
    }
  }

  // Initialize search if search input exists
  initSearch();

  // Add keyboard navigation
  document.addEventListener("keydown", function (e) {
    // ESC key closes mobile menu
    if (e.key === "Escape") {
      mobileNav.classList.remove("active");
      const icon = mobileMenuBtn.querySelector("i");
      icon.className = "fas fa-bars";
    }

    // Arrow keys for page navigation
    if (e.altKey) {
      const currentPage = document.querySelector(".page.active");
      const currentIndex = Array.from(pages).indexOf(currentPage);

      if (e.key === "ArrowLeft" && currentIndex > 0) {
        const prevPageId = pages[currentIndex - 1].id;
        showPage(prevPageId);
      } else if (e.key === "ArrowRight" && currentIndex < pages.length - 1) {
        const nextPageId = pages[currentIndex + 1].id;
        showPage(nextPageId);
      }
    }
  });

  // Add print functionality
  function printPage() {
    window.print();
  }

  // Add print button event listener if it exists
  const printBtn = document.getElementById("printBtn");
  if (printBtn) {
    printBtn.addEventListener("click", printPage);
  }

  // Add theme toggle functionality (for future dark mode)
  function toggleTheme() {
    document.body.classList.toggle("dark-theme");
    localStorage.setItem(
      "theme",
      document.body.classList.contains("dark-theme") ? "dark" : "light"
    );
  }

  // Load saved theme
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark") {
    document.body.classList.add("dark-theme");
  }

  // Add theme toggle button event listener if it exists
  const themeToggle = document.getElementById("themeToggle");
  if (themeToggle) {
    themeToggle.addEventListener("click", toggleTheme);
  }

  // Performance optimization: Lazy load images
  const images = document.querySelectorAll("img[data-src]");
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.classList.remove("lazy");
        imageObserver.unobserve(img);
      }
    });
  });

  images.forEach((img) => imageObserver.observe(img));

  console.log("Migration Survey Website initialized successfully!");
});
