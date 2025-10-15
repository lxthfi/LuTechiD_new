// Minimal JS: form handling + smooth scroll
document.getElementById('submitBtn').addEventListener('click', function(){
  var form = document.getElementById('leadForm');
  var name = form.name.value.trim();
  var email = form.email.value.trim();
  if(!name || !email){
    alert('Isi nama dan email terlebih dahulu.');
    return;
  }
  // Simulasi pengiriman (no backend). Untuk produksi: kirim ke endpoint API.
  document.getElementById('formResult').style.display = 'block';
  setTimeout(function(){document.getElementById('formResult').style.display='none';form.reset()}, 2500);
});

// Smooth scroll for internal links
document.querySelectorAll('a[href^="#"]').forEach(function(a){
  a.addEventListener('click', function(e){
    var href = a.getAttribute('href');
    if(href.length>1){
      e.preventDefault();
      var el = document.querySelector(href);
      if(el) el.scrollIntoView({behavior:'smooth',block:'start'});
    }
  });
});