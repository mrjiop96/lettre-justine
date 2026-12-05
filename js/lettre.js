// Lettre d'invitation : un toucher brise le cachet, ouvre le rabat et fait sortir la lettre.
(function () {
  var env = document.getElementById('enveloppe');

  function ouvrir() {
    if (document.body.classList.contains('ouvert')) { return; }
    document.body.classList.add('casse');                                   // cachet qui se brise
    setTimeout(function () { document.body.classList.add('ouvert'); }, 450); // rabat puis lettre
    setTimeout(function () { document.body.classList.add('lue'); }, 1700);   // lettre devant, plein cadre
  }

  document.addEventListener('click', ouvrir);   // clic n'importe où (texte compris)
  env.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); ouvrir(); }
  });
})();
