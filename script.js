let coinPosition;

function startGame() {
  coinPosition = Math.floor(Math.random() * 3);
  document.getElementById("result").innerText = "";
}

function guess(choice) {
  if (choice === coinPosition) {
    document.getElementById("result").innerText = "🎉 You WON! Coin was here!";
  } else {
    document.getElementById("result").innerText =
      "❌ Wrong! Coin was under cup " + (coinPosition + 1);
  }
}

// Start first round
startGame();

