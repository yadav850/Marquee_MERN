const draggableItems = Object.values(
  document.getElementsByClassName('draggables')
);

const containers = Object.values(document.getElementsByClassName('containers'));

containers.forEach((container) => {
  container.addEventListener('dragover', (e) => {
    e.preventDefault();

    const draggableItem = document.querySelector('.dragging');
    container.appendChild(draggableItem);
  });
});

draggableItems.forEach((item) => {
  item.addEventListener('dragstart', (e) => {
    item.classList.add('dragging');
    console.log('dragStarts');
  });

  item.addEventListener('dragend', (e) => {
    item.classList.remove('dragging');
    console.log('dragend');
  });
});