document.addEventListener('DOMContentLoaded', function () {

  const buttons = document.querySelectorAll('.btn');

  buttons.forEach(function (btn) {
    btn.addEventListener('mousemove', function (e) {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top  - rect.height / 2;
      btn.style.transform = 'translateY(-2px) rotateX(' + (-y / 12) + 'deg) rotateY(' + (x / 18) + 'deg)';
    });

    btn.addEventListener('mouseleave', function () {
      btn.style.transform = '';
    });
  });

});
