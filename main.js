// 1. Mobile navigation toggle
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });
}

// 2. Hero slide switcher (index.html)
const slides = [
  {
    eyebrow: "LEARN · INNOVATE · EXCEL",
    title: "Welcome to <span>Nexus</span> Institute of Technology",
    subtitle: "Building tomorrow's innovators, today.",
  },
  {
    eyebrow: "ACADEMIC EXCELLENCE",
    title: "Explore <span>Technology</span> &amp; Applied Sciences",
    subtitle: "Practical programs built for modern careers and research.",
  },
  {
    eyebrow: "CAMPUS &amp; ODEL",
    title: "Connected <span>Learning</span> Community",
    subtitle:
      "Access library resources, student portals, and campus activities.",
  },
];

let currentSlide = 0;
const heroEyebrow = document.getElementById("heroEyebrow");
const heroTitle = document.getElementById("heroTitle");
const heroSubtitle = document.getElementById("heroSubtitle");
const slideIndicator = document.getElementById("slideIndicator");
const prevSlide = document.getElementById("prevSlide");
const nextSlide = document.getElementById("nextSlide");

function renderSlide(index) {
  if (!heroEyebrow || !heroTitle || !heroSubtitle) return;
  heroEyebrow.innerHTML = slides[index].eyebrow;
  heroTitle.innerHTML = slides[index].title;
  heroSubtitle.textContent = slides[index].subtitle;
  if (slideIndicator) {
    slideIndicator.textContent = `Slide ${index + 1} of ${slides.length}`;
  }
}

if (prevSlide && nextSlide) {
  prevSlide.addEventListener("click", () => {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    renderSlide(currentSlide);
  });

  nextSlide.addEventListener("click", () => {
    currentSlide = (currentSlide + 1) % slides.length;
    renderSlide(currentSlide);
  });
}

// 3. Footer quick .edu + password check
const quickCheckForm = document.getElementById("quickCheckForm");
if (quickCheckForm) {
  quickCheckForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const email = document
      .getElementById("checkEmail")
      .value.trim()
      .toLowerCase();
    const password = document.getElementById("checkPassword").value;
    const result = document.getElementById("checkResult");

    if (!email.endsWith(".edu")) {
      result.style.color = "#fca5a5";
      result.textContent = "Refused: Email must end with .edu";
      return;
    }
    if (password.length < 6) {
      result.style.color = "#fca5a5";
      result.textContent = "Refused: Password must be at least 6 characters.";
      return;
    }
    result.style.color = "#86efac";
    result.textContent = "Accepted: Valid .edu email and password.";
  });
}

// 4. Admissions form check (admissions.html)
const admissionForm = document.getElementById("admissionForm");
if (admissionForm) {
  admissionForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.getElementById("applicantName").value.trim();
    const program = document.getElementById("programSelect").value;
    const mode = document.getElementById("studyMode").value;
    const status = document.getElementById("admissionStatus");

    if (name.length < 2 || !program) {
      status.style.color = "#b91c1c";
      status.textContent = "Please enter your full name and select a program.";
      return;
    }
    status.style.color = "#15803d";
    status.textContent = `Application received for ${name} (${program} — ${mode}).`;
    admissionForm.reset();
  });
}

// 5. Standalone login pages redirect handler (pages/login/*.html)
const portalForms = document.querySelectorAll(".portal-login-form");
portalForms.forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const portalName = form.dataset.portalName || "NIT Portal";
    const redirectUrl = form.dataset.redirect;
    const email = form
      .querySelector(".portal-email")
      .value.trim()
      .toLowerCase();
    const password = form.querySelector(".portal-pass").value;
    const roleField = document.getElementById("staffRole");
    const role = roleField ? roleField.value : portalName;
    const feedback = form.parentElement.querySelector(".portal-feedback");

    if (!email.endsWith(".edu")) {
      feedback.style.color = "#b91c1c";
      feedback.textContent = "Refused: Email must end with .edu";
      return;
    }
    if (password.length < 6) {
      feedback.style.color = "#b91c1c";
      feedback.textContent = "Refused: Password must be at least 6 characters.";
      return;
    }

    sessionStorage.setItem("nitUserEmail", email);
    sessionStorage.setItem("nitUserRole", role);

    feedback.style.color = "#15803d";
    feedback.textContent = `Accepted: Redirecting to ${portalName}...`;

    if (redirectUrl) {
      setTimeout(() => {
        window.location.href = redirectUrl;
      }, 600);
    }
  });
});

// 6. Active user banner on authorized portal pages (students.html, staff.html, odel.html)
const activeUserBanner = document.getElementById("activeUserBanner");
if (activeUserBanner) {
  const savedEmail = sessionStorage.getItem("nitUserEmail") || "guest@nit.edu";
  const savedRole = sessionStorage.getItem("nitUserRole") || "Authorized User";
  activeUserBanner.textContent = `Signed in as ${savedEmail} (${savedRole})`;
}

// 7. Library search filter (library.html)
const librarySearch = document.getElementById("librarySearch");
if (librarySearch) {
  librarySearch.addEventListener("input", () => {
    const query = librarySearch.value.trim().toLowerCase();
    document.querySelectorAll("#libraryGrid .resource-card").forEach((card) => {
      const text = (card.textContent + " " + card.dataset.topic).toLowerCase();
      card.style.display = text.includes(query) ? "block" : "none";
    });
  });
}

// 8. Explore NIT category filter (explorenit.html)
const filterButtons = document.querySelectorAll(".filter-btn");
if (filterButtons.length > 0) {
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const category = btn.dataset.filter;
      document
        .querySelectorAll("#exploreGrid .explore-card")
        .forEach((card) => {
          card.style.display =
            category === "all" || card.dataset.category === category
              ? "block"
              : "none";
        });
    });
  });
}
