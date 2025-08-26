document.addEventListener('DOMContentLoaded', () => {
  const hamburger = document.querySelector('.hamburger');
  const nav = document.querySelector('.nav');
  const body = document.body;
  const menuLinks = document.querySelectorAll('.menu li a');

  hamburger.addEventListener('click', () => {
    nav.classList.toggle('active');
    body.classList.toggle('no-scroll');
  });

  menuLinks.forEach(link => {
    link.addEventListener('click', e => {
      const href = link.getAttribute('href');
      if(href.startsWith('#')) {
        e.preventDefault();
        nav.classList.remove('active');
        body.classList.remove('no-scroll');

        const target = document.querySelector(href);
        if(target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  });
});


<script>
  document.addEventListener("DOMContentLoaded", function() {
    const video = document.querySelector(".hero-video");
    video.play().catch(() => {
      // se o navegador bloquear autoplay, começa só quando o usuário clicar
      video.setAttribute("controls", "true");
    });
  });
</script>