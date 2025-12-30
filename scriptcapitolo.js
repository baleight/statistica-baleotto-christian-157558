    function toggleCode(button) {
      const content = button.nextElementSibling; // Trova il contenuto dopo il bottone

      if (content.style.display === "block") {
        content.style.display = "none";
      } else {
          content.style.display = "block";
          }
        }
	function copyCode(button) {
    // Trova il codice corrispondente (il codice si trova prima del bottone di copia)
    const codeElement = button.previousElementSibling.querySelector('code');

    // Crea un range di testo per selezionare e copiare il contenuto del codice
    const range = document.createRange();
    range.selectNode(codeElement);

    // Usa il selettore per copiarlo negli appunti
    window.getSelection().removeAllRanges(); // Cancella eventuali selezioni precedenti
    window.getSelection().addRange(range); // Seleziona il codice
    document.execCommand("copy"); // Copia il testo selezionato

    // Mostra un feedback che il codice è stato copiato
    alert("Codice copiato negli appunti!");

    // Deseleziona il testo
    window.getSelection().removeAllRanges();
}