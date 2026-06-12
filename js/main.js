// ── DOM references ──────────────────────────────────────────────────
var fullNameInput = document.getElementById("fullNameInput");
var phoneNumberInput = document.getElementById("phoneNumberInput");
var emailAdressInput = document.getElementById("emailAdressInput");
var locationAdressInput = document.getElementById("locationAdressInput");
var groupInput = document.getElementById("groupInput");
var notesInput = document.getElementById("notesInput");
var photoInput = document.getElementById("photoInput");
var searchInput = document.getElementById("searchInput");
var favoriteInput = document.getElementById("favoriteInput");
var emergencyInput = document.getElementById("emergencyInput");
var contentContainer = document.getElementById("contentContainer");
var addBtn = document.getElementById("addBtn");
var updateBtn = document.getElementById("updateBtn");
var modalElement = document.getElementById("exampleModal");
var modal = bootstrap.Modal.getOrCreateInstance(modalElement);

// stat card numbers
var totalContactsEl = document.getElementById("totalContacts");
var favoriteContactsEl = document.getElementById("favoriteContacts");
var emergencyContactsEl = document.getElementById("emergencyContacts");

// subtitle under "All Contacts"
var contactsSubtitle = document.getElementById("contactsSubtitle");

// empty state block
var emptyState = document.getElementById("emptyState");

// sidebar lists
var favoritesList = document.getElementById("favoritesList");
var emergencyList = document.getElementById("emergencyList");

// validation alert elements
var alertForm = document.querySelector(".alertForm");

var inputList = [
  fullNameInput,
  phoneNumberInput,
  emailAdressInput,
  locationAdressInput,
];

// ── Data ─────────────────────────────────────────────────────────────
var contentList = [];
var updatedIndex = 0;

if (localStorage.getItem("contentList") !== null) {
  contentList = JSON.parse(localStorage.getItem("contentList"));
}

// ── Init ─────────────────────────────────────────────────────────────
displayAllContents(contentList);
updateStatistics();

// ── ADD ──────────────────────────────────────────────────────────────
function addContent() {
  if (
    validateContent(fullNameInput) &&
    validateContent(phoneNumberInput) &&
    validateContent(emailAdressInput) &&
    validateContent(locationAdressInput)
  ) {
    var content = {
      fullName: fullNameInput.value,
      phoneNumber: phoneNumberInput.value,
      emailAdress: emailAdressInput.value,
      address: locationAdressInput.value,
      img: photoInput.files[0]
        ? "img/" + photoInput.files[0].name
        : "img/download.png",
      group: groupInput.value,
      notes: notesInput.value,
      photo: photoInput.value,
      favorite: favoriteInput.checked,
      emergency: emergencyInput.checked,
    };

    contentList.push(content);
    localStorage.setItem("contentList", JSON.stringify(contentList));

    displayAllContents(contentList);
    updateStatistics();
    hideFormAlert();
    clearValidationState();
    clearForm();
    modal.hide();
  } else {
    alertForm.classList.replace("d-none", "d-block");
  }
}

// ── UPDATE ────────────────────────────────────────────────────────────
function updateContent() {
  if (
    validateContent(fullNameInput) &&
    validateContent(phoneNumberInput) &&
    validateContent(emailAdressInput) &&
    validateContent(locationAdressInput)
  ) {
    var content = {
      fullName: fullNameInput.value,
      phoneNumber: phoneNumberInput.value,
      emailAdress: emailAdressInput.value,
      address: locationAdressInput.value,
      img: photoInput.files[0]
        ? "img/" + photoInput.files[0].name
        : contentList[updatedIndex].img,
      group: groupInput.value,
      notes: notesInput.value,
      photo: photoInput.value,
      favorite: favoriteInput.checked,
      emergency: emergencyInput.checked,
    };

    contentList.splice(updatedIndex, 1, content);
    localStorage.setItem("contentList", JSON.stringify(contentList));

    updateBtn.classList.replace("d-block", "d-none");
    addBtn.classList.replace("d-none", "d-block");

    displayAllContents(contentList);
    updateStatistics();
    hideFormAlert();
    clearValidationState();
    clearForm();

    bootstrap.Modal.getInstance(document.getElementById("exampleModal")).hide();
  } else {
    alertForm.classList.replace("d-none", "d-block");
  }
}

// ── DELETE ────────────────────────────────────────────────────────────
function deleteContent(index) {
  contentList.splice(index, 1);
  localStorage.setItem("contentList", JSON.stringify(contentList));
  displayAllContents(contentList);
  updateStatistics();
}

// ── SET FORM FOR UPDATE ───────────────────────────────────────────────
function setFormForUpdate(index) {
  var content = contentList[index];

  fullNameInput.value = content.fullName;
  phoneNumberInput.value = content.phoneNumber;
  emailAdressInput.value = content.emailAdress;
  locationAdressInput.value = content.address;
  groupInput.value = content.group;
  notesInput.value = content.notes;
  photoInput.value = content.photo;
  favoriteInput.checked = content.favorite;
  emergencyInput.checked = content.emergency;

  addBtn.classList.replace("d-block", "d-none");
  updateBtn.classList.replace("d-none", "d-block");

  updatedIndex = index;

  new bootstrap.Modal(document.getElementById("exampleModal")).show();
}

// ── RESET MODAL (called by Add Contact button) ────────────────────────
function resetModal() {
  clearForm();
  updateBtn.classList.replace("d-block", "d-none");
  addBtn.classList.replace("d-none", "d-block");
}

// ── SEARCH ────────────────────────────────────────────────────────────
function searchByNameContent() {
  var query = searchInput.value.toLowerCase();
  var results = contentList.filter(function (c) {
    return (
      c.fullName.toLowerCase().includes(query) ||
      c.emailAdress.toLowerCase().includes(query) ||
      c.phoneNumber.includes(query)
    );
  });
  displayAllContents(results);
}

// ── DISPLAY ALL CONTACTS ──────────────────────────────────────────────
function displayAllContents(list) {
  // toggle empty state
  if (list.length === 0) {
    contentContainer.innerHTML = "";
    emptyState.style.display = "flex";
  } else {
    emptyState.style.display = "none";
    var html = "";
    for (var i = 0; i < list.length; i++) {
      html += buildContactCard(list[i], i);
    }
    contentContainer.innerHTML = html;
  }
}

function buildContactCard(contact, index) {
  return `
<div class="col-md-4">
    <div class="content">
        <div class="content-header">
            <div class="logo">${contact.fullName.charAt(0).toUpperCase()}</div>
            <div class="naming">
                <h3>${contact.fullName}</h3>
                <p><i class="fa-solid fa-phone fa-2xs"></i> ${contact.phoneNumber}</p>
            </div>
        </div>
        <div class="content-body">
            <p><i class="fa-solid fa-envelope fa-2xs"></i> ${contact.emailAdress}</p>
            <p><i class="fa-solid fa-location-dot fa-2xs"></i> ${contact.address}</p>
            <span>${contact.group}</span>
            <p>${contact.notes}</p>
        </div>
        <div class="content-footer">
            <div class="right-icons">
                <i class="fa-solid fa-phone fa-2xs" title="Call"></i>
                <i class="fa-solid fa-envelope fa-2xs" title="Email"></i>
            </div>
            <div class="left-icons">
                <button onclick="setFormForUpdate(${index})" title="Edit">
                    <i class="fa-solid fa-pen fa-2xs"></i>
                </button>
                <button onclick="deleteContent(${index})" title="Delete">
                    <i class="fa-solid fa-trash fa-2xs"></i>
                </button>
            </div>
        </div>
    </div>
</div>`;
}

// ── UPDATE STATISTICS + SUBTITLE + SIDEBARS ───────────────────────────
function updateStatistics() {
  var total = contentList.length;
  var favorites = contentList.filter(function (c) {
    return c.favorite;
  });
  var emergency = contentList.filter(function (c) {
    return c.emergency;
  });

  // stat cards
  totalContactsEl.textContent = total;
  favoriteContactsEl.textContent = favorites.length;
  emergencyContactsEl.textContent = emergency.length;

  // subtitle
  contactsSubtitle.textContent =
    "Manage and organize your " + total + " contact" + (total === 1 ? "" : "s");

  // sidebar panels
  updateSidebar(favoritesList, favorites, "No favorites yet");
  updateSidebar(emergencyList, emergency, "No emergency contacts");
}

function updateSidebar(container, list, emptyMessage) {
  if (list.length === 0) {
    container.innerHTML = '<p class="sidebar-empty">' + emptyMessage + "</p>";
    return;
  }

  var html = "";
  for (var i = 0; i < list.length; i++) {
    html += `
<div class="sidebar-item">
    <div class="sidebar-item-avatar">${list[i].fullName.charAt(0).toUpperCase()}</div>
    <div>
        <p class="sidebar-item-name">${list[i].fullName}</p>
        <p class="sidebar-item-phone">${list[i].phoneNumber}</p>
    </div>
</div>`;
  }
  container.innerHTML = html;
}

// ── HELPERS ───────────────────────────────────────────────────────────
function clearForm() {
  fullNameInput.value = "";
  phoneNumberInput.value = "";
  emailAdressInput.value = "";
  locationAdressInput.value = "";
  groupInput.value = "";
  notesInput.value = "";
  photoInput.value = "";
  favoriteInput.checked = false;
  emergencyInput.checked = false;
}

function hideFormAlert() {
  if (alertForm.classList.contains("d-block")) {
    alertForm.classList.replace("d-block", "d-none");
  }
}

function clearValidationState() {
  for (var i = 0; i < inputList.length; i++) {
    inputList[i].classList.remove("is-valid", "is-invalid");
  }
}

// ── VALIDATION ────────────────────────────────────────────────────────
var regex = {
  fullNameInput: /^[a-zA-Z ]{6,30}$/,
  phoneNumberInput: /^(010|011|012|015)[0-9]{8}$/,
  emailAdressInput: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  locationAdressInput: /^[a-zA-Z0-9\s,.-]{5,50}$/,
};

var alertMap = {
  fullNameInput: document.querySelector(".alertName"),
  phoneNumberInput: document.querySelector(".alertPhone"),
  emailAdressInput: document.querySelector(".alertEmail"),
  locationAdressInput: document.querySelector(".alertAdress"),
};

function validateContent(element) {
  var alertEl = alertMap[element.id];

  if (!regex[element.id].test(element.value)) {
    element.classList.add("is-invalid");
    element.classList.remove("is-valid");
    alertEl.classList.replace("d-none", "d-block");
    return false;
  } else {
    element.classList.add("is-valid");
    element.classList.remove("is-invalid");
    if (alertEl.classList.contains("d-block")) {
      alertEl.classList.replace("d-block", "d-none");
    }
    return true;
  }
}

// blur validation on each required input
for (var i = 0; i < inputList.length; i++) {
  inputList[i].addEventListener("blur", function () {
    validateContent(this);
  });
}
