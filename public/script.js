/**
 * APPLICATION CLIENT « UPE-TASKER »
 * Script d'interaction avec le DOM
 * Université Privée de l'Estuaire
 * Module : Génie Logiciel
 */

// ======================================================
// PHASE 1 : SÉLECTION DES ÉLÉMENTS DU DOM
// ======================================================

// Formulaire d'ajout de tâche

const formulaireTaches = document.getElementById("task-form");

// Champ de saisie

const champSaisieTache = document.getElementById("task-input");

// Liste des tâches

const conteneurListeTaches = document.getElementById("task-list");


// ======================================================
// PHASE 2 : ÉCOUTEUR D'ÉVÉNEMENT SUR LE FORMULAIRE
// ======================================================

formulaireTaches.addEventListener("submit", function (evenementCapture) {

    // Empêche le rechargement automatique de la page

    evenementCapture.preventDefault();

    // Récupère et nettoie le texte saisi

    const intituleTacheNettoye = champSaisieTache.value.trim();

    // ==================================================
    // CONTRÔLE DE VALIDITÉ
    // ==================================================

    if (intituleTacheNettoye === "") {
        alert(
            "Erreur de saisie : L'intitulé de la tâche universitaire ne peut être vide."
        );
        return;
    }

    // ==================================================
    // PHASE 3 : CRÉATION D'UN NOUVEL ÉLÉMENT <li>
    // ==================================================

    const nouvelElementLi = document.createElement("li");

    // Ajoute le texte de la tâche
    // textContent protège contre les failles XSS

    nouvelElementLi.textContent = intituleTacheNettoye;

    // Ajoute la classe CSS

    nouvelElementLi.classList.add("task-item");

    // ==================================================
    // PHASE 4 : AJOUT DE L'ÉLÉMENT DANS LA LISTE
    // ==================================================

    conteneurListeTaches.appendChild(nouvelElementLi);

    // ==================================================
    // PHASE 5 : AMÉLIORATION DE L'EXPÉRIENCE UTILISATEUR
    // ==================================================

    // Vide le champ de saisie

    champSaisieTache.value = "";

    // Replace le curseur dans le champ

    champSaisieTache.focus();
});