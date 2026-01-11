const startBtn = document.querySelector('.start-btn');
const container = document.querySelector('.container');
const result = document.querySelector('.result');

startBtn.addEventListener('click', handlestart);

function handlestart() {
  const promises = [...container.children].map(() => {
    return new Promise((resolve, reject) => {
      const random = Math.random();

      if (random > 0.5) {
        resolve('🤑');
      }
      reject('😈');
    });
  });
  Promise.allSettled(promises).then(items => {
    console.log(items);

    items.forEach((item, idx) => {
      container.children[idx].textContent = '';
      result.textContent = '';
      setTimeout(() => {
        container.children[idx].textContent = item.value || item.reason;
      }, 1000 * (idx + 1));
    });

    const isWinner =
      items.every(({ status }) => status === 'fulfilled') ||
      items.every(({ status }) => status === 'rejected');
    console.log(isWinner);

    setTimeout(() => {
      result.textContent = isWinner ? 'WINNER' : 'LOSER';
    }, 1000 * (items.length + 1));

    // result.textContent = isWinner ? 'WINNER' : 'LOSER';
  });
}
// if (idx === items.length - 1) {
//   result.textContent = isWinner ? 'WINNER' : 'LOSER';
// }
