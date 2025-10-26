// Date cible: 31 janvier 2026 à 04:32 AM
const targetDate = new Date('2026-01-31T04:32:00').getTime();

function updateCountdown() {
    // Obtenir la date et l'heure actuelles
    const now = new Date().getTime();

    // Calculer la différence
    const difference = targetDate - now;

    // Vérifier si le compte à rebours est terminé
    if (difference <= 0) {
        document.getElementById('days').textContent = '00';
        document.getElementById('hours').textContent = '00';
        document.getElementById('minutes').textContent = '00';
        document.getElementById('seconds').textContent = '00';
        return;
    }

    // Calculer les jours, heures, minutes et secondes
    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);

    // Formater les nombres avec des zéros devant si nécessaire
    const formatNumber = (num) => num.toString().padStart(2, '0');

    // Mettre à jour l'affichage
    document.getElementById('days').textContent = formatNumber(days);
    document.getElementById('hours').textContent = formatNumber(hours);
    document.getElementById('minutes').textContent = formatNumber(minutes);
    document.getElementById('seconds').textContent = formatNumber(seconds);
}

// Mettre à jour le compte à rebours immédiatement
updateCountdown();

// Mettre à jour le compte à rebours toutes les secondes
setInterval(updateCountdown, 1000);
