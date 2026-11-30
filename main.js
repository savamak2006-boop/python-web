document.addEventListener('DOMContentLoaded', () => {
  const burger = document.getElementById('burger');
  const mobileMenu = document.getElementById('mobile-menu');

  if (burger && mobileMenu) {
    burger.addEventListener('click', () => {
      const isHidden = mobileMenu.classList.toggle('hidden');
      burger.setAttribute('aria-expanded', String(!isHidden));
    });
  }
});
