const buttons = document.querySelectorAll('.filters button');
const items = document.querySelectorAll('.gallery-item');

buttons.forEach(button => {
  button.addEventListener('click', () => {

    buttons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');

    const filter = button.dataset.filter;

    items.forEach(item => {
      if (filter === 'all' || item.dataset.category === filter) {
        item.classList.remove('hide');
      } else {
        item.classList.add('hide');
      }
    });

  });
});
document.querySelectorAll('.gallery img').forEach(img => { img.addEventListener('click', () => { const overlay = document.createElement('div') ; overlay.className = 'lightbox' ; overlay.innerHTML = ` <img src="${img.src}" class="enlarged"> <span class="close">&times;</span>` ; document.body.appendChild(overlay) ; overlay.querySelector('.close').onclick = () => overlay.remove() ; }) ; }) ;