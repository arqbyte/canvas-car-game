import { Car } from "./car";
import { getColours } from "./colour-api";

export class Drawing {
  canvas: HTMLCanvasElement;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
  }

  async createCars(numberOfCars: number, canvasHeight: number): Promise<Car[]> {
    const cars: Car[] = [];
    const colours = await getColours(numberOfCars * 2);

    const spacing = canvasHeight / numberOfCars;

    for (let i = 1; i < numberOfCars + 1; i++) {
      const x = 20;
      const y = spacing * (i - 1) + 115;

      cars.push(
        new Car(x, y, i, colours[(i - 1) * 2], colours[(i - 1) * 2 + 1]),
      );
    }

    return cars;
  }

  finishline(ctx: CanvasRenderingContext2D, finishedLineX: number): void {
    for (let i = 0; i < 32; i++) {
      if (i % 2 === 0) {
        ctx.fillStyle = "white";
      } else {
        ctx.fillStyle = "black";
      }

      const y = i * 25;

      ctx.fillRect(finishedLineX, y, 25, 25);
    }
  }

  renderFrame(cars: Car[]): void {
    const ctx = this.canvas.getContext("2d");

    if (!ctx) return;

    ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    for (const car of cars) {
      car.draw(ctx);
    }

    this.finishline(ctx, 1100);
  }
}
