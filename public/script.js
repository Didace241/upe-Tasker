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
// PHASE 2 : FONCTION D'AFFICHAGE D'UNE TÂCHE DANS LE DOM
// ======================================================
function afficherUneTacheDansLeDOM(texte, idTache) {
    const nouvelElementLi = document.createElement('li');
    nouvelElementLi.classList.add('task-item');

    const zoneTexte = document.createElement('span');
    zoneTexte.textContent = texte;
    nouvelElementLi.appendChild(zoneTexte);

    const conteneurActions = document.createElement('div');

    // ==================================================
    // BOUTON "MODIFIER" : bascule en mode édition inline
    // ==================================================
    const boutonModifier = document.createElement('button');
    boutonModifier.textContent = "Mod";
    boutonModifier.classList.add('edit-btn');
    boutonModifier.addEventListener('click', () => {
        if (nouvelElementLi.querySelector('input[type="text"]')) return;

        const texteActuel = zoneTexte.textContent;
        const champEdition = document.createElement('input');
        champEdition.type = 'text';
        champEdition.value = texteActuel;
        nouvelElementLi.replaceChild(champEdition, zoneTexte);
        champEdition.focus();
        boutonModifier.textContent = "Enregistrer";

        const sauvegarderChangements = () => {
            const intituleModifie = champEdition.value.trim();
            if (intituleModifie !== "") {
                modifierTexteTacheSurLeServeur(idTache, intituleModifie, zoneTexte);
            }
            nouvelElementLi.replaceChild(zoneTexte, champEdition);
            boutonModifier.textContent = "Mod";
        };

        champEdition.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') sauvegarderChangements();
        });

        const actionUniqueSauvegarde = () => {
            sauvegarderChangements();
            boutonModifier.removeEventListener('click', actionUniqueSauvegarde);
        };
        boutonModifier.addEventListener('click', actionUniqueSauvegarde, { once: true });
    });
    conteneurActions.appendChild(boutonModifier);

    // ==================================================
    // BOUTON "SUPPRIMER" : déclenche la suppression physique
    // ==================================================
    const boutonSupprimer = document.createElement('button');
    boutonSupprimer.textContent = "Sup";
    boutonSupprimer.classList.add('delete-btn');
    boutonSupprimer.addEventListener('click', () => {
        supprimerTacheSurLeServeur(idTache, nouvelElementLi);
    });
    conteneurActions.appendChild(boutonSupprimer);

    nouvelElementLi.appendChild(conteneurActions);
    conteneurListeTaches.appendChild(nouvelElementLi);
}

// ======================================================
// PHASE 3 : IMPLÉMENTATION DU CANAL DE LECTURE RÉSEAU (READ)
// ======================================================
function chargerLesTachesAdaptive() {
    fetch('/api/tasks')
        .then(response => {
            if (!response.ok) throw new Error("Erreur lors de la récupération des données.");
            return response.json();
        })
        .then(taches => {
            conteneurListeTaches.innerHTML = "";
            taches.forEach(tache => {
                afficherUneTacheDansLeDOM(tache.label, tache._id);
            });
        })
        .catch(erreur => console.error(" -> [CLIENT ERREUR] Impossible de charger les tâches :", erreur));
}

// ======================================================
// PHASE 4 : IMPLÉMENTATION DU CANAL DE CRÉATION ASYNCHRONE (CREATE)
// ======================================================
function enregistrerTacheSurLeServeur(texteTache) {
    const corpsRequete = JSON.stringify({ label: texteTache });
    fetch('/api/tasks', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: corpsRequete
    })
        .then(response => {
            if (!response.ok) throw new Error("Le serveur a refusé la création du document.");
            return response.json();
        })
        .then(tacheEnregistree => {
            afficherUneTacheDansLeDOM(tacheEnregistree.label, tacheEnregistree._id);
        })
        .catch(erreur => console.error(" -> [CLIENT ERREUR] Échec de l'enregistrement :", erreur));
}

// ======================================================
// PHASE 5 : IMPLÉMENTATION DU CANAL DE MISE À JOUR CIBLÉE (UPDATE)
// ======================================================
function modifierTexteTacheSurLeServeur(idTache, nouveauTexte, elementTexte) {
    const corpsRequete = JSON.stringify({ label: nouveauTexte });
    fetch(`/api/tasks/${idTache}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: corpsRequete
    })
        .then(response => {
            if (!response.ok) throw new Error("Échec de la validation ou de la modification serveur.");
            return response.json();
        })
        .then(tacheModifiee => {
            elementTexte.textContent = tacheModifiee.label;
        })
        .catch(erreur => console.error(" -> [CLIENT ERREUR] Erreur lors de la mise à jour :", erreur));
}

// ======================================================
// PHASE 6 : IMPLÉMENTATION DU CANAL DE SUPPRESSION LOGIQUE ET PHYSIQUE (DELETE)
// ======================================================
function supprimerTacheSurLeServeur(idTache, elementHtmlAEffacer) {
    fetch(`/api/tasks/${idTache}`, { method: 'DELETE' })
        .then(response => {
            if (!response.ok) throw new Error("Le serveur a refusé la suppression.");
            return response.json();
        })
        .then(() => {
            elementHtmlAEffacer.remove();
        })
        .catch(erreur => console.error(" -> [CLIENT ERREUR] Échec de la suppression :", erreur));
}

// ======================================================
// PHASE 7 : ÉCOUTEUR D'ÉVÉNEMENT SUR LE FORMULAIRE
// ======================================================
formulaireTaches.addEventListener('submit', function (e) {
    e.preventDefault();

    const intituleTacheNettoye = champSaisieTache.value.trim();

    if (intituleTacheNettoye === "") {
        alert("L'intitulé de la tâche ne peut être vide.");
        return;
    }

    enregistrerTacheSurLeServeur(intituleTacheNettoye);
    champSaisieTache.value = "";
    champSaisieTache.focus();
});

// ======================================================
// PHASE 8 : CHARGEMENT INITIAL DES TÂCHES AU DÉMARRAGE
// ======================================================
chargerLesTachesAdaptive();