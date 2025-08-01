document.addEventListener("DOMContentLoaded", function () {
  // Typed text animation
  const typedText = document.querySelector(".typed-text");
  const phrases = ["Prajwal Malla", "a BCS Student", "a Tech Enthusiast"];
  let i = 0, j = 0, currentPhrase = [], isDeleting = false;

  function loop() {
    typedText.innerHTML = currentPhrase.join("");

    if (i < phrases.length) {
      if (!isDeleting && j <= phrases[i].length) {
        currentPhrase.push(phrases[i][j]);
        j++;
      } else if (isDeleting && j >= 0) {
        currentPhrase.pop();
        j--;
      }

      if (j == phrases[i].length) {
        isDeleting = true;
      }
      if (isDeleting && j === 0) {
        isDeleting = false;
        i = (i + 1) % phrases.length;
      }
    }

    const speed = isDeleting ? 50 : 150;
    setTimeout(loop, speed);
  }
  loop();

  // Scroll animation using Intersection Observer
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.animate-on-scroll').forEach(el => {
    observer.observe(el);
  });
});

// Project filtering function
function filterProjects(category) {
  const cards = document.querySelectorAll('.project-card');
  cards.forEach(card => {
    card.style.display = (category === 'all' || card.dataset.category === category) ? 'block' : 'none';
  });
}
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, { threshold: 0.1 });

document.addEventListener("DOMContentLoaded", function () {
  // Existing code...

  // Sidebar indicator logic
  const navLinks = document.querySelectorAll(".nav-links a");
  const nav = document.querySelector(".nav-links");

  // Create indicator element
  const indicator = document.createElement("div");
  indicator.classList.add("nav-indicator");
  nav.appendChild(indicator);

  function updateIndicator(el) {
    const rect = el.getBoundingClientRect();
    const navRect = nav.getBoundingClientRect();
    const offsetTop = el.offsetTop;
    indicator.style.top = offsetTop + "px";
    indicator.style.height = el.offsetHeight + "px";
  }

  // Set indicator initially on active link
  const activeLink = document.querySelector(".nav-links a.active");
  if (activeLink) updateIndicator(activeLink);

  // On hover, move indicator
  navLinks.forEach(link => {
    link.addEventListener("mouseenter", () => {
      updateIndicator(link);
    });
    link.addEventListener("mouseleave", () => {
      // Return to active link
      if (activeLink) updateIndicator(activeLink);
    });

    // Update active link on click
    link.addEventListener("click", (e) => {
      navLinks.forEach(l => l.classList.remove("active"));
      link.classList.add("active");
      updateIndicator(link);
    });
  });
});
document.addEventListener("DOMContentLoaded", function () {
  // Typed text and other code here (if any)...

  const navLinks = document.querySelectorAll(".nav-links a");
  const nav = document.querySelector(".nav-links");

  // Create indicator element
  const indicator = document.createElement("div");
  indicator.classList.add("nav-indicator");
  nav.appendChild(indicator);

  function updateIndicator(el) {
    indicator.style.top = el.offsetTop + "px";
    indicator.style.height = el.offsetHeight + "px";
  }

  // Initially set indicator to active link
  let activeLink = document.querySelector(".nav-links a.active");
  if (activeLink) updateIndicator(activeLink);

  // On hover, move indicator temporarily
  navLinks.forEach(link => {
    link.addEventListener("mouseenter", () => updateIndicator(link));
    link.addEventListener("mouseleave", () => {
      if (activeLink) updateIndicator(activeLink);
    });

    // On click, update active link
    link.addEventListener("click", (e) => {
      navLinks.forEach(l => l.classList.remove("active"));
      link.classList.add("active");
      activeLink = link;
      updateIndicator(link);
    });
  });

  // Scroll tracking
  const sections = Array.from(navLinks).map(link => {
    const href = link.getAttribute("href");
    return document.querySelector(href);
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const index = sections.indexOf(entry.target);
          if (index !== -1) {
            // Remove active from all links
            navLinks.forEach(l => l.classList.remove("active"));
            // Add active to current
            navLinks[index].classList.add("active");
            activeLink = navLinks[index];
            updateIndicator(activeLink);
          }
        }
      });
    },
    {
      rootMargin: "-50% 0px -50% 0px", // Trigger when section is near middle
      threshold: 0
    }
  );

  sections.forEach(section => {
    if (section) observer.observe(section);
  });
});
