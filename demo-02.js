const gameplay = document.querySelector('.game-video [data-embed]');

gameplay.addEventListener('click', event => {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();

  const player = document.createElement('iframe');
  player.title = gameplay.getAttribute('aria-label');
  player.src = gameplay.dataset.embed;
  player.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
  player.referrerPolicy = 'strict-origin-when-cross-origin';
  gameplay.replaceWith(player);
  player.focus();
});
