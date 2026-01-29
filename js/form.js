const submitBTN = document.querySelector("form button");
const formulaire = document.querySelector("form");

const nameInput = document.querySelector("#nameInput");
const emailInput = document.querySelector("#email");
const addrInput = document.querySelector("#postalAddr");
const zipInput = document.querySelector("#zip");
const cityInput = document.querySelector("#city");
const emailRegex = /^((?!\.)[\w-_.]*[^.])(@\w+)(\.\w+(\.\w+)?[^.\W])$/gim;

submitBTN.addEventListener("click", (event) => {
  document.querySelector(".nameError").textContent = "";
  document.querySelector(".nameError").style.display = "none";
  document.querySelector(".emailError").textContent = "";
  document.querySelector(".emailError").style.display = "none";
  document.querySelector(".postalError").textContent = "";
  document.querySelector(".postalError").style.display = "none";
  document.querySelector(".zipError").style.display = "none";
  document.querySelector(".zipError").textContent = "";
  document.querySelector(".cityError").style.display = "none";
  document.querySelector(".cityError").textContent = "";

  event.preventDefault();
  if (nameInput.value.length < 5) {
    document.querySelector(".nameError").style.display = "flex";
    document.querySelector(".nameError").textContent =
      "Veuillez entrer un nom de plus de 5 caractères";
    return;
  }
  if (!emailInput.value.toLowerCase().match(emailRegex)) {
    document.querySelector(".emailError").style.display = "flex";
    document.querySelector(".emailError").textContent =
      "L'email n'est pas valide";
    return;
  }
  if (addrInput.value.length < 10 || !addrInput.value) {
    document.querySelector(".postalError").style.display = "flex";
    document.querySelector(".postalError").textContent =
      "L'adresse postale n'est pas valide";
    return;
  }
  if (zipInput.value.length < 5) {
    document.querySelector(".zipError").style.display = "flex";
    document.querySelector(".zipError").textContent =
      "Le code postal n'est pas valide";
    return;
  }
  if (cityInput.value.length < 1) {
    document.querySelector(".cityError").style.display = "flex";
    document.querySelector(".cityError").textContent =
      "Veuillez séléctionné une ville";
    return;
  }

  //formulaire.submit();
});

zipInput.addEventListener("blur", async function () {
  const codePostal = this.value.trim();
  cityInput.disabled = true;
  cityInput.innerHTML = "<option value=''>Chargement...</option>";

  try {
    const response = await fetch(
      `https://geo.api.gouv.fr/communes?codePostal=${codePostal}`,
    );
    const communes = await response.json();

    cityInput.innerHTML = '<option value="">Choisissez une commune</option>';
    if (communes.length === 0) {
      cityInput.disabled = false;
      return;
    }

    communes.forEach((commune) => {
      const option = new Option(commune.nom, commune.code);
      cityInput.appendChild(option);
    });
    cityInput.disabled = false;
  } catch (error) {
    console.error("Erreur API:", error);
    cityInput.innerHTML = '<option value="">Erreur de chargement</option>';
    cityInput.disabled = false;
  }
});
