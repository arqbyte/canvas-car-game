import { Drawing } from "./drawing";
import { Stopwatch } from "./stopwatch";
import { Car } from "./car";
import { StorageManager } from "./storage-manager";
import { RaceResults } from "./types";

export class Race {
  canvas: HTMLCanvasElement;
  timerElement: HTMLSpanElement;
  startRaceButton: HTMLButtonElement;
  resetRaceButton: HTMLButtonElement;
  chosenWinningCar: HTMLInputElement;
  private drawing: Drawing;
  private stopwatch: Stopwatch;
  private cars: Car[] = [];
  private isRunning: boolean = false;
  private finishLineX: number = 1100;

  constructor(
    canvas: HTMLCanvasElement,
    timerElement: HTMLSpanElement,
    startRaceButton: HTMLButtonElement,
    resetRaceButton: HTMLButtonElement,
    chosenWinningCar: HTMLInputElement,
  ) {
    this.canvas = canvas;
    this.timerElement = timerElement;
    this.startRaceButton = startRaceButton;
    this.resetRaceButton = resetRaceButton;
    this.chosenWinningCar = chosenWinningCar;
    this.drawing = new Drawing(this.canvas);
    this.stopwatch = new Stopwatch();
  }

  async init(canvas: HTMLCanvasElement = this.canvas): Promise<void> {
    if (!(canvas instanceof HTMLCanvasElement)) {
      console.warn("Canvas element not found");
      return;
    }

    const ctx = canvas.getContext("2d");

    if (!ctx) {
      console.warn("2D Context unavailable");
      return;
    }

    this.cars = await this.drawing.createCars(5, canvas.height);
    this.drawing.renderFrame(this.cars);
  }

  startRace() {
    if (this.isRunning) return;
    this.isRunning = true;
    this.stopwatch.start();
    this.startRaceButton.disabled = true;
    requestAnimationFrame(() => this.loop());
  }

  resetRace() {
    this.startRaceButton.disabled = false;
    this.resetRaceButton.hidden = true;
    this.init(this.canvas);
    this.timerElement.textContent = "00:00";
  }

  // The formatted results inside getHistory() is AI generated
  getHistory(): void {
    const data = StorageManager.getRaceResults();

    if (!data || data.length === 0) {
      window.alert("No race history found.");
      return;
    }

    const formattedResults = data
      .map(
        (race, index) =>
          `Race ${index + 1}: Car #${race.winningCar}, Time: ${race.raceTime}s, ${race.userWon ? "Won" : "Lost"}`,
      )
      .join("\n");

    window.alert(`Last ${data.length} Races:\n${formattedResults}`);
  }

  private loop(): void {
    if (!this.isRunning) return;

    for (const car of this.cars) {
      car.move();
    }

    this.drawing.renderFrame(this.cars);

    const seconds = this.stopwatch.getElapsedSeconds();
    this.timerElement.textContent = seconds.toFixed(2);

    for (const car of this.cars) {
      if (car.hasFinished(this.finishLineX)) {
        this.isRunning = false;
        this.stopwatch.stop();

        const timeTaken = this.stopwatch.getElapsedSeconds().toFixed(2);
        console.log(`Race finished in ${timeTaken}s`);

        const userWin =
          Number(this.chosenWinningCar.value) === car.carNumber ? true : false;

        StorageManager.saveRaceResults({
          winningCar: car.carNumber,
          raceTime: timeTaken,
          userWon: userWin,
        });

        this.resetRaceButton.hidden = false;
        window.alert(
          `Winning Car is ${car.carNumber}, and took ${timeTaken}s and YOU ${userWin ? "WON" : "LOST"}`,
        );

        return;
      }
    }
    requestAnimationFrame(() => this.loop());
  }
}
