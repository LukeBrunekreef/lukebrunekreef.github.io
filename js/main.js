(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('.site-nav');

  if (!menuButton || !navigation) return;

  const setMenuButtonState = (isOpen) => {
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Menu sluiten' : 'Menu openen');
  };

  menuButton.addEventListener('click', () => {
    const isOpen = navigation.classList.toggle('is-open');
    setMenuButtonState(isOpen);
  });

  navigation.addEventListener('click', (event) => {
    if (!event.target.closest('a')) return;
    navigation.classList.remove('is-open');
    setMenuButtonState(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !navigation.classList.contains('is-open')) return;
    navigation.classList.remove('is-open');
    setMenuButtonState(false);
    menuButton.focus();
  });

  window.matchMedia('(min-width: 761px)').addEventListener('change', () => {
    navigation.classList.remove('is-open');
    setMenuButtonState(false);
  });
})();
