const readline = require("readline");

const options = ["Pedra", "Papel", "Tesoura"];

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function play() {
  const computerIndex = Math.floor(Math.random() * options.length);

  rl.question("Escolha: Pedra, Papel ou Tesoura? ", (input) => {
    const userRaw = input;
    const userNormalized = userRaw.trim().toLowerCase();

    const lowerOptions = options.map((opt) => opt.toLowerCase());
    const userIndex = lowerOptions.indexOf(userNormalized);

    if (userIndex === -1) {
      console.log("❌ Escolha inválida. Digite Pedra, Papel ou Tesoura.");
      return play();
    }

    const userChoicePretty = options[userIndex];
    const computerChoicePretty = options[computerIndex];

    console.log(`👉 Você escolheu: ${userChoicePretty}`);
    console.log(`🤖 Computador escolheu: ${computerChoicePretty}`);

    const diff = (userIndex - computerIndex + options.length) % options.length;

    if (diff === 0) {
      console.log("😐 Empate!");
    } else if (diff === 1) {
      console.log("🎉 Você venceu!");
    } else {
      console.log("💀 Você perdeu!");
    }

    rl.question("Jogar novamente? (s/n): ", (answer) => {
      if (answer.trim().toLowerCase() === "s") {
        play();
      } else {
        console.log("👋 Até a próxima!");
        rl.close();
      }
    });
  });
}

play();
