/* MOVIE SCENES */
const scenes = [
  { text: "In a world driven by code...", duration: 2000 },
  { text: "Where logic creates experiences...", duration: 2300 },
  { text: "One developer decided to tell a story...", duration: 2400 },
  { text: "Not with video...", duration: 2000 },
  { text: "But with JavaScript, Promises & Async/Await", duration: 3000 },
  {
    text: "Welcome to the Async Movie Experience 🎬",
    duration: 3000,
    action: "race"
  }
];

/* MOVIE CONTROLLER */
const moviePlayer = {
  currentScene: 0,
  textElement: document.getElementById("scene-text"),
  raceArea: document.getElementById("race-area"),
  startBtn: document.getElementById("startRace"),

  play() {
    this.runScenes();
  },

  async runScenes() {
    for (this.currentScene = 0; this.currentScene < scenes.length; this.currentScene++) {
      const scene = scenes[this.currentScene];
      await this.playScene(scene);

      if (scene.action === "race") {
        this.startRaceScene();
        break;
      }
    }
  },

  playScene(scene) {
    return new Promise(resolve => {
      this.textElement.classList.remove("show");

      setTimeout(() => {
        this.textElement.textContent = scene.text;
        this.textElement.classList.add("show");
      }, 300);

      setTimeout(resolve, scene.duration);
    });
  },

  startRaceScene() {
    this.textElement.style.display = "none";
    this.raceArea.classList.remove("hidden");

    this.startBtn.addEventListener("click", () => {
      this.startRace();
    }, { once: true });
  },

  async startRace() {
    const car1 = document.querySelector(".car1");
    const car2 = document.querySelector(".car2");

    await this.countdown();

    car1.classList.add("racing");
    car2.classList.add("racing");

    const finishLine = 700;

    const speed1 = 2500 + Math.random() * 1500;
    const speed2 = 2500 + Math.random() * 1500;

    car1.style.transitionDuration = `${speed1}ms`;
    car2.style.transitionDuration = `${speed2}ms`;

    car1.style.transform = `translateX(${finishLine}px)`;
    car2.style.transform = `translateX(${finishLine}px)`;

    setTimeout(() => {
      this.showWinner(speed1, speed2);
    }, Math.max(speed1, speed2));
  },

  countdown() {
    return new Promise(async resolve => {
      const countdown = document.createElement("div");
      countdown.id = "countdown";
      this.raceArea.prepend(countdown);

      const steps = ["3", "2", "1", "GO!"];

      for (let step of steps) {
        countdown.textContent = step;
        countdown.style.opacity = 1;
        await this.wait(700);
        countdown.style.opacity = 0;
        await this.wait(300);
      }

      countdown.remove();
      resolve();
    });
  },

  showWinner(speed1, speed2) {
    const winner = document.createElement("div");
    winner.id = "winner";

    let prize = "";
    if (speed1 < speed2) {
      winner.textContent = "Yellow Car Wins 🏆";
      prize = "🥇 Gold Prize";
    } else {
      winner.textContent = "Cyan Car Wins 🏆";
      prize = "🥈 Silver Prize";
    }

    const prizeDiv = document.createElement("div");
    prizeDiv.id = "prize";
    prizeDiv.textContent = prize;

    this.raceArea.appendChild(winner);
    this.raceArea.appendChild(prizeDiv);

    setTimeout(() => winner.classList.add("show"), 100);

    setTimeout(() => {
      this.showThankYou();
    }, 3500);
  },

  showThankYou() {
    this.raceArea.classList.add("hidden");
    this.textElement.style.display = "block";
    this.textElement.textContent = "Thank You for Watching ❤️";
    this.textElement.classList.add("show");
  },

  wait(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
};

/* START MOVIE */
moviePlayer.play();
