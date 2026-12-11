// ITX 4112 Week 4 Lab: Collaborative JSON Clinic Board
// Partner B (Browser developer) completes TODO 3 to TODO 8 in this file.
// Look for the lines marked  // TODO  and replace the placeholder code.
 
const statusFilter = document.querySelector("#status-filter");
const patientList = document.querySelector("#patient-list");
const patientCount = document.querySelector("#patient-count");
const errorMessage = document.querySelector("#error-message");
const cardTemplate = document.querySelector("#patient-card-template");
 
// Holds the patient array after patients.json has been loaded and parsed.
let allPatients = [];
 
async function loadPatients() {
  try {
    // TODO 3 — Fetch the JSON file and check the HTTP result.
    //   a) Request "patients.json" with fetch() and await the response.
    //   b) If response.ok is false, throw new Error("Request failed: " + response.status)
    // fetch() only fails on network errors, so we check response.ok ourselves for errors like 404.
    const response = await fetch("patients.json");
    if (!response.ok) {
      throw new Error("Request failed: " + response.status);
    }
 
    // TODO 4 — Turn the JSON text into JavaScript data.
    //   We read the raw text first so that a syntax error gets its own message.
    //   Replace null with JSON.parse(jsonText)
    // JSON.parse turns the text into objects/arrays; invalid JSON throws a SyntaxError caught below.
    const jsonText = await response.text();
    const data = JSON.parse(jsonText);
 
    allPatients = data.clinic.patients;
    renderPatients();
  } catch (error) {
    // Provided: different messages for a JSON syntax error and a request error.
    if (error instanceof SyntaxError) {
      showError("patients.json is not valid JSON. " + error.message);
    } else {
      showError("Could not load patient records. " + error.message);
    }
  }
}
 
function renderPatients() {
  const selected = statusFilter.value;
  patientList.replaceChildren(); // clear old cards
 
  // TODO 5 — Filter by status.
  //   Keep every patient when selected is "all".
  //   Otherwise keep only patients whose status matches selected.
  //   Hint: allPatients.filter(p => selected === "all" || p.status === selected)
  // filter() returns a new array with only the patients that pass the test.
  const visiblePatients = allPatients.filter(p => selected === "all" || p.status === selected);
 
  visiblePatients.forEach(createPatientCard);
  patientCount.textContent = visiblePatients.length + " of " + allPatients.length + " patients shown";
}
 
function createPatientCard(patient) {
  const card = cardTemplate.content.firstElementChild.cloneNode(true);
  card.classList.add(patient.status);
 
  // TODO 6 — Display the patient name safely.
  //   Put patient.name into the heading with textContent (never innerHTML).
  // textContent shows the name as plain text, so any HTML or script inside it won't run.
  const nameHeading = card.querySelector(".patient-name");
  nameHeading.textContent = patient.name;
 
  card.querySelector(".status-badge").textContent = patient.status;
  card.querySelector(".patient-meta").textContent = patient.id + " • " + patient.ward;
  card.querySelector(".patient-condition").textContent = "Condition: " + patient.condition;
 
  // TODO 7 — Read a nested value safely.
  //   preferredLanguage lives inside the nested "contact" object.
  //   Use optional chaining (?.) so a patient with no contact does not crash the page,
  //   and ?? to show "Not recorded" when the value is missing:
  //   patient.contact?.preferredLanguage ?? "Not recorded"
  // ?. returns undefined instead of crashing if contact is missing; ?? then swaps in the fallback.
  const language = patient.contact?.preferredLanguage ?? "Not recorded";
  card.querySelector(".patient-language").textContent = "Preferred language: " + language;
 
  // Provided: an array of strings joined into one line.
  const allergies = patient.allergies ?? [];
  card.querySelector(".patient-allergies").textContent =
    "Allergies: " + (allergies.length > 0 ? allergies.join(", ") : "None recorded");
 
  // TODO 8 — Loop through the observations array.
  //   For each observation object, create an <li>, set its textContent to
  //   code, value and unit (for example "HR 118 bpm"), and append it to observationList.
  //   Hint: (patient.observations ?? []).forEach(obs => { ... })
  const observationList = card.querySelector(".observation-list");
  // One <li> per observation; ?? [] means a patient with no observations just shows an empty list.
  (patient.observations ?? []).forEach(obs => {
    const item = document.createElement("li");
    item.textContent = obs.code + " " + obs.value + " " + obs.unit;
    observationList.append(item);
  });
 
  // Provided: the button hands this patient to message.js (Partner C / extension).
  card.querySelector(".view-json").addEventListener("click", () => {
    if (typeof showJsonMessage === "function") {
      showJsonMessage(patient);
    }
  });
 
  patientList.append(card);
}
 
function showError(message) {
  errorMessage.textContent = message;
  errorMessage.hidden = false;
  patientCount.textContent = "";
}
 
statusFilter.addEventListener("change", renderPatients);
loadPatients();
has context menu