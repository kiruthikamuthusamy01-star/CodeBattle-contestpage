// Select navigation elements and sections
const navItems = document.querySelectorAll(".nav-item");
const contentSections = document.querySelectorAll(".content-section");
const joinContestBtn = document.getElementById("joinContestBtn");

// Select mobile sidebar elements
const sidebar = document.getElementById("sidebar");
const sidebarOverlay = document.getElementById("sidebarOverlay");
const menuToggleBtn = document.getElementById("menuToggleBtn");
const closeSidebarBtn = document.getElementById("closeSidebarBtn");

// Select search elements
const searchInput = document.getElementById("searchInput");
const searchMessage = document.getElementById("searchMessage");
const leaderboardBody = document.getElementById("leaderboardBody");
const noSearchResults = document.getElementById("noSearchResults");

// Select registration form elements
const registrationForm = document.getElementById("registrationForm");
const nameInput = document.getElementById("participantName");
const languageSelect = document.getElementById("programmingLanguage");
const experienceSelect = document.getElementById("experienceLevel");

const nameError = document.getElementById("nameError");
const languageError = document.getElementById("languageError");
const experienceError = document.getElementById("experienceError");
const successMessage = document.getElementById("successMessage");

// Function to switch between dashboard sections without page reload
function showSection(sectionId) {
  for (let i = 0; i < contentSections.length; i++) {
    contentSections[i].classList.remove("active");
  }

  for (let i = 0; i < navItems.length; i++) {
    navItems[i].classList.remove("active");
    if (navItems[i].getAttribute("data-section") === sectionId) {
      navItems[i].classList.add("active");
    }
  }

  const targetSection = document.getElementById(sectionId);
  if (targetSection) {
    targetSection.classList.add("active");
  }

  searchMessage.classList.add("hidden");
  closeMobileSidebar();
}

// Sidebar navigation click events
for (let i = 0; i < navItems.length; i++) {
  navItems[i].addEventListener("click", function () {
    const target = this.getAttribute("data-section");
    showSection(target);
  });
}

// "Join the Contest" button navigates to Register section
joinContestBtn.addEventListener("click", function () {
  showSection("register");
});

// Mobile sidebar open and close helpers
function openMobileSidebar() {
  sidebar.classList.add("open");
  sidebarOverlay.classList.add("active");
}

function closeMobileSidebar() {
  sidebar.classList.remove("open");
  sidebarOverlay.classList.remove("active");
}

menuToggleBtn.addEventListener("click", openMobileSidebar);
closeSidebarBtn.addEventListener("click", closeMobileSidebar);
sidebarOverlay.addEventListener("click", closeMobileSidebar);

// Helper to show an error message on a specific field
function showFieldError(inputElement, errorElement, message) {
  errorElement.textContent = message;
  inputElement.classList.add("input-error");
}

// Helper to clear an error message on a specific field
function clearFieldError(inputElement, errorElement) {
  errorElement.textContent = "";
  inputElement.classList.remove("input-error");
}

// Clear error messages immediately when user corrects inputs
nameInput.addEventListener("input", function () {
  if (nameInput.value.trim() !== "") {
    clearFieldError(nameInput, nameError);
  }
});

languageSelect.addEventListener("change", function () {
  if (languageSelect.value !== "") {
    clearFieldError(languageSelect, languageError);
  }
});

experienceSelect.addEventListener("change", function () {
  if (experienceSelect.value !== "") {
    clearFieldError(experienceSelect, experienceError);
  }
});

// Handle registration form submission with validation
registrationForm.addEventListener("submit", function (event) {
  event.preventDefault();

  let isValid = true;
  successMessage.classList.add("hidden");
  successMessage.textContent = "";

  // 1. Validate participant name
  if (nameInput.value.trim() === "") {
    showFieldError(nameInput, nameError, "Please enter your name.");
    isValid = false;
  } else {
    clearFieldError(nameInput, nameError);
  }

  // 2. Validate programming language
  if (languageSelect.value === "") {
    showFieldError(languageSelect, languageError, "Please select a programming language.");
    isValid = false;
  } else {
    clearFieldError(languageSelect, languageError);
  }

  // 3. Validate experience level
  if (experienceSelect.value === "") {
    showFieldError(experienceSelect, experienceError, "Please select your experience level.");
    isValid = false;
  } else {
    clearFieldError(experienceSelect, experienceError);
  }

  // Stop if any field is invalid
  if (!isValid) {
    return;
  }

  // Show success message and reset form
  successMessage.textContent = "Registration Successful! Welcome to CodeBattle.";
  successMessage.classList.remove("hidden");
  registrationForm.reset();
});

// Basic search functionality: navigate to matching sections or filter leaderboard participants
function handleSearch() {
  const rawQuery = searchInput.value.trim();
  const query = rawQuery.toLowerCase();
  const rows = leaderboardBody.querySelectorAll("tr");
  let matchCount = 0;

  // Reset row visibility when search is cleared
  if (query === "") {
    for (let i = 0; i < rows.length; i++) {
      rows[i].style.display = "";
    }
    searchMessage.classList.add("hidden");
    searchMessage.textContent = "";
    noSearchResults.classList.add("hidden");
    return;
  }

  // Check if query matches a section name
  if (query === "dashboard" || query === "home") {
    showSection("dashboard");
    searchMessage.textContent = 'Showing section: Dashboard';
    searchMessage.classList.remove("hidden");
    return;
  } else if (query === "contest" || query === "problems") {
    showSection("contest");
    searchMessage.textContent = 'Showing section: Contest';
    searchMessage.classList.remove("hidden");
    return;
  } else if (query === "register" || query === "join") {
    showSection("register");
    searchMessage.textContent = 'Showing section: Register';
    searchMessage.classList.remove("hidden");
    return;
  } else if (query === "leaderboard" || query === "rank") {
    for (let i = 0; i < rows.length; i++) {
      rows[i].style.display = "";
    }
    noSearchResults.classList.add("hidden");
    showSection("leaderboard");
    searchMessage.textContent = 'Showing section: Leaderboard';
    searchMessage.classList.remove("hidden");
    return;
  }

  // Otherwise filter leaderboard rows by participant name, language, or score
  for (let i = 0; i < rows.length; i++) {
    const rowText = rows[i].textContent.toLowerCase();
    if (rowText.indexOf(query) !== -1) {
      rows[i].style.display = "";
      matchCount++;
    } else {
      rows[i].style.display = "none";
    }
  }

  showSection("leaderboard");

  if (matchCount === 0) {
    noSearchResults.classList.remove("hidden");
    searchMessage.textContent = 'No participants matched "' + rawQuery + '".';
  } else {
    noSearchResults.classList.add("hidden");
    searchMessage.textContent = 'Showing ' + matchCount + ' matching participant(s) for "' + rawQuery + '".';
  }

  searchMessage.classList.remove("hidden");
}

searchInput.addEventListener("input", handleSearch);
