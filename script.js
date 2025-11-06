document.addEventListener('DOMContentLoaded', function() {
    // Sélectionner tous les titres de section dans la colonne de droite
    const sectionHeaders = document.querySelectorAll('.right-column section h4');

    // Fonction pour basculer la visibilité du contenu d'une section
    function toggleSection() {
        // Trouver le parent section de l'élément cliqué
        const section = this.parentNode;
        // Sélectionner le contenu de la section (ul ou p)
        const content = section.querySelector('ul') || section.querySelector('p');
        
        // Basculer la classe 'hidden' sur le contenu
        content.classList.toggle('hidden');
        
        // Changer le texte du titre pour indiquer si la section est ouverte ou fermée
        if (content.classList.contains('hidden')) {
            this.textContent = this.textContent.replace('▲', '▼') + ' ▼';
        } else {
            this.textContent = this.textContent.replace('▼', '▲') + ' ▲';
        }
    }

    // Ajouter un événement click à chaque titre de section
    sectionHeaders.forEach(header => {
        header.addEventListener('click', toggleSection);
    });
});