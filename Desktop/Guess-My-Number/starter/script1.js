let number = Math.trunc(Math.random() * 20) + 1;
let score = 20;
let highscore = 0;
const displayMessage = function () {
  document.querySelector('.message').textContent = message;
};
document.querySelector('.check').addEventListener('click', function () {
  const guess = Number(document.querySelector('.guess').value);
  console.log(guess, typeof guess);
  if (guess === number) {
    displayMessage('You are a genius,you did it');
    document.querySelector('.number').textContent = number;

    document.querySelector('body').style.backgroundColor = '#60b347';
    document.querySelector('.number').style.width = '30rem';

    if (score > highscore) {
      highscore = score;
      document.querySelector('.highscore').textContent = highscore;
    }
  } else if (!guess && score > 1) {
    displayMessage('You can do better, lets give it another try');
    score--;
    document.querySelector('.score').textContent = score;
  } else if (!guess && score < 1) {
    displayMessage('You lost the game');
    document.querySelector('.score').textContent = 0;
    //WHEN THE GUESS IS WRONG
  } else if (guess !== number) {
    if (score > 1) {
      displayMessage(guess > number ? 'Its too high' : 'Its too low');
      // instead of this , i use a generic function displayMessage to avoid a lot of work
      //document.querySelector('.message').textContent =
      //  guess > number ? 'Its too high' : 'Its too low';
      score--;
      document.querySelector('.score').textContent = score;
    } else {
      displayMessage('You lost the game');
      // document.querySelector('.message').textContent = 'You lost the game';
      document.querySelector('.score').textContent = 0;
    }
  }
});

/*WHEN THE GUESS IS TOO HIGH 
}else if (guess > number) {
    if (score > 1) {
      document.querySelector('.message').textContent = 'Its too high';
      score--;
      document.querySelector('.score').textContent = score;
    } else {
      document.querySelector('.message').textContent = 'You lost the game';
      document.querySelector('.score').textContent = 0;
    }
    //WHEN THE GUESS IS TOO LOW
  } else if (guess < number) {
    if (score > 1) {
      document.querySelector('.message').textContent = 'Its too low';
      score--;
      document.querySelector('.score').textContent = score;
    } else {
      document.querySelector('.message').textContent = 'You lost the game';
      document.querySelector('.score').textContent = 0;
    }
  }*/

document.querySelector('.again').addEventListener('click', function () {
  const guess = Number(document.querySelector('.guess').value);
  number = Math.trunc(Math.random() * 20) + 1;
  score = 20;
  document.querySelector('.score').textContent = score;
  document.querySelector('.number').textContent = '?';
  displayMessage('......Start guessing');
  // document.querySelector('.message').textContent = '......Start guessing';
  document.querySelector('.guess').value = '';
  document.querySelector('.number').style.width = '15rem';
  document.querySelector('body').style.backgroundColor = '#222';
});
