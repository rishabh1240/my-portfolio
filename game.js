// Start here if you're new to JavaScript. The game only needs four changing values.
function setupGame() {
  const result = document.querySelector("#result");
  const maximum = 124;
  const guessLimit = 7;
  const form = document.querySelector("#cp form");
  const input = form.querySelector("input");
  const submitButton = form.querySelector("button");
  const feedback = document.querySelector("#response");
  const bounds = document.querySelector("#bounds");
  const bar = document.querySelector(".range b");

  let secretNumber, lowest, highest, guessesUsed;

  function startRound() {
    // Math.random() is below 1. Rounding down gives 0–123, so add 1.
    secretNumber = Math.floor(Math.random() * maximum) + 1;
    lowest = 1;
    highest = maximum;
    guessesUsed = 0;
    feedback.textContent = "Choose wisely.";
    clearInterval(result.timer);
    result.hidden = true;
    input.disabled = false;
    submitButton.disabled = false;
    drawRange();
  }

  function drawRange() {
    // The browser checks min and max before running our submit handler.
    input.min = lowest;
    input.max = highest;
    input.value = "";
    bounds.textContent = lowest === highest ? String(lowest) : lowest + " – " + highest;

    // Both endpoints count. For example, 5 through 7 contains three numbers.
    const remaining = highest - lowest + 1;
    bar.style.marginLeft = ((lowest - 1) / maximum) * 100 + "%";
    bar.style.width = (remaining / maximum) * 100 + "%";
  }

  function finishRound(won) {
    if (won) {
      playVerdict(result);
      const unit = guessesUsed === 1 ? " guess!" : " guesses!";
      feedback.textContent = "Found " + secretNumber + " in " + guessesUsed + unit;
    } else {
      feedback.textContent = "It was " + secretNumber + ". Try halving the range each time.";
    }
    lowest = secretNumber;
    highest = secretNumber;
    input.disabled = true;
    submitButton.disabled = true;
  }

  function checkGuess(event) {
    // Stop the form from reloading the page and losing the current round.
    event.preventDefault();
    const guess = input.valueAsNumber;
    guessesUsed++;
    if (guess === secretNumber || guessesUsed === guessLimit) {
      finishRound(guess === secretNumber);
    } else {
      const tooLow = guess < secretNumber;
      if (tooLow) lowest = guess + 1;
      else highest = guess - 1;
      const hint = tooLow ? "Higher. " : "Lower. ";
      feedback.textContent = hint + (guessLimit - guessesUsed) + " left.";
      input.focus();
    }
    drawRange();
  }
  form.addEventListener("submit", checkGuess);
  document.querySelector("#reset").addEventListener("click", startRound);
  startRound();
}

// Only a correct guess triggers the verdict. Reset cancels the animation.
function playVerdict(element) {
  const steps = [
    "Submitting...",
    "Running on test 1",
    "Running on test 7",
    "Running on test 24",
    "Accepted",
  ];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let index = reduced ? steps.length - 1 : 0;
  element.hidden = false;
  function showStep() {
    element.textContent = steps[index];
    const done = index === steps.length - 1;
    element.classList.toggle("accepted", done);
    if (done) clearInterval(element.timer);
    index++;
  }
  if (!reduced) element.timer = setInterval(showStep, 500);
  showStep();
}
