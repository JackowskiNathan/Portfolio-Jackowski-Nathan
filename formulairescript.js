  (function () {
    var form = document.getElementById("form-contact");
    var statut = document.getElementById("form-statut");
    if (!form || !window.fetch) return;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      statut.textContent = "Envoi en cours…";
      fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { "Accept": "application/json" }
      }).then(function (r) {
        if (r.ok) {
          statut.textContent = "Message envoyé, merci !";
          form.reset();
        } else {
          statut.textContent = "L'envoi a échoué, réessaie ou écris-moi par mail.";
        }
      }).catch(function () {
        statut.textContent = "Erreur réseau, réessaie ou écris-moi par mail.";
      });
    });
  })();