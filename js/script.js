// Affiche l'année dans tous les éléments id annee
(function setYear() {
  var years = document.querySelectorAll('[id^="annee"]');
  var y = new Date().getFullYear();
  years.forEach(function(el){ el.textContent = y; });
})();

// Horloge : met à jour l'élément #clock chaque seconde
(function startClock(){
  var clock = document.getElementById('clock');
  if (!clock) return;
  function tick(){
    var now = new Date();
    var hh = String(now.getHours()).padStart(2,'0');
    var mm = String(now.getMinutes()).padStart(2,'0');
    var ss = String(now.getSeconds()).padStart(2,'0');
    clock.textContent = 'Heure actuelle : ' + hh + ':' + mm + ':' + ss;
  }
  tick();
  setInterval(tick,1000);
})();

// Modal vidéo
(function modalVideo(){
  var modal = document.getElementById('modal');
  var open = document.getElementById('openVideo');
  var close = document.getElementById('closeModal');

  if (open && modal) {
    open.addEventListener('click', function(){
      modal.setAttribute('aria-hidden','false');
    });
  }
  if (close && modal) {
    close.addEventListener('click', function(){ modal.setAttribute('aria-hidden','true'); });
  }

  // Fermeture au clic hors contenu
  if (modal) {
    modal.addEventListener('click', function(e){
      if (e.target === modal) modal.setAttribute('aria-hidden','true');
    });
  }
})();

// Petit handler pour demander une démo
(function demoHandler(){
  var btn = document.getElementById('buyBtn');
  if (!btn) return;
  btn.addEventListener('click', function(){
    alert('Merci ! Votre demande de démonstration a bien été reçue. Nous revenons vers vous par email.');
  });
})();

// Mettre la classe active dans le menu en fonction du fichier courant
(function setActiveNav(){
  var links = document.querySelectorAll('.menu-principal a');
  var path = window.location.pathname.split('/').pop();
  if (!path) path = 'index.html';
  links.forEach(function(a){
    var href = a.getAttribute('href');
    if (href === path) {
      a.classList.add('active');
    } else {
      a.classList.remove('active');
    }
  });
})();