document.querySelectorAll('.toggleButton').forEach((button, index) => {
    button.addEventListener('click', function() {
        const content = document.querySelectorAll('.content')[index];
        const containers = document.querySelectorAll('.container');

        // Se il contenuto è già espanso, lo ripristiniamo
        if (content.classList.contains('expanded')) {
            content.classList.remove('expanded');
            content.style.maxHeight = null;

            // Ripristina la visualizzazione di tutti i container
            containers.forEach(container => {
                container.style.display = 'block';
            });

            // Rimuovi la classe active per far tornare la freccia alla posizione originale
            button.classList.remove('active');
        } else {
            // Nascondi tutti i container tranne quello cliccato
            containers.forEach((container, i) => {
                if (i !== index) {
                    container.style.display = 'none';
                } else {
                    container.style.display = 'block'; // Mantieni visibile il container cliccato
                }
            });

            // Espandi l'iframe del capitolo selezionato
            content.classList.add('expanded');
            content.style.maxHeight = "100vh"; // Espande il contenuto

            // Aggiungi la classe active per ruotare la freccia
            button.classList.add('active');
        }
    });
});
