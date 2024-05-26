import { VElement } from "../framework/VElement.js";

export class timerWait {
  constructor(proops) {
    // this.time= 20; // Initial duration of 20 seconds

    // this.timerDisplay = new VElement('div', { class: 'timer-display', id: 'timerDisplay' }, '00:20');
    // add users here
    this.timerContainer = new VElement(
      "div",
      { class: "contain", id: "room" },
      [
        new VElement("div", { class: "timer-container" }, [
          new VElement(
            "div",
            { class: "timer-display", id: "timerDisplay" },
            "20"
          ),
        ]),
        new VElement("div", { id: "players" }, []),
      ]
    );
  }

  render() {
    return this.timerContainer.render();
  }

  roomWait(players = []) {
    const blockPlayers = document.getElementById("players");
    blockPlayers.innerHTML = "";
    for (let player of players) {
      const newPlayer = new VElement("div", { class: "message" }, [
        new VElement("span", {}, `${player.avatar}`),
        new VElement("span", {}, `${player.nickname} `),
      ]).render();
      blockPlayers.appendChild(newPlayer);
    }
  }

  start() {
    if (!this.isRunning) {
      this.isRunning = true;
      this.startTime = Date.now() - this.elapsedTime;
      this.updateTimer();
    }
  }

  stop() {
    if (this.isRunning) {
      this.isRunning = false;
      cancelAnimationFrame(this.timerInterval);
    }
  }

  reset() {
    this.isRunning = false;
    cancelAnimationFrame(this.timerInterval);
    this.currentDuration = 20000; // Reset to initial duration of 20 seconds
    this.elapsedTime = 0;
    this.updateDisplay(this.currentDuration);
  }

  updateDisplay(time) {
    document.getElementById("timerDisplay").textContent = time;
  }
}
