const circles = document.querySelectorAll('.circle');

  circles.forEach(circle => {
    const number = circle.dataset.number;

    circle.addEventListener('mouseenter', () => {
      document.querySelectorAll(`.circle[data-number="${number}"]`)
        .forEach(el => el.classList.add('highlight'));
    });

    circle.addEventListener('mouseleave', () => {
      document.querySelectorAll(`.circle[data-number="${number}"]`)
        .forEach(el => el.classList.remove('highlight'));
    });
  });
  
function guessNumber() {
  const input = document.getElementById('boxesInput').value;
  const boxes = input.split(',').map(b => parseInt(b.trim()));
  let guessedNumber = 0;

  boxes.forEach(box => {
    if (box >= 1 && box <= 6) {
      guessedNumber |= (1 << (box - 1)); // Set the (box-1)th bit
    }
  });

  document.getElementById('result').textContent = `Your number is: ${guessedNumber}`;
}
