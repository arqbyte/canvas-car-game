function drawCircle(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  colour: string,
): void {
  ctx.beginPath();
  ctx.fillStyle = colour;
  ctx.arc(x, y, radius, 0, 2 * Math.PI);
  ctx.fill();
}

export class Car {
  x: number;
  y: number;
  carNumber: number;
  bodyColour: string;
  windowColour: string;

  private readonly carWidth = 140;

  constructor(
    x = 0,
    y = 0,
    carNumber: number,
    bodyColour: string,
    windowColour: string,
  ) {
    this.x = x;
    this.y = y;
    this.carNumber = carNumber;
    this.bodyColour = bodyColour;
    this.windowColour = windowColour;
  }

  move() {
    const randomNumber = Math.floor(Math.random() * 5) + 1;
    this.x += randomNumber;
  }

  // Week 5A Slide 37 - Draw Numbers

  draw(ctx: CanvasRenderingContext2D): void {
    ctx.beginPath();
    ctx.moveTo(this.x, this.y);
    ctx.lineTo(this.x, this.y - 40);
    ctx.lineTo(this.x + 140, this.y - 40);
    ctx.lineTo(this.x + 140, this.y);
    ctx.lineTo(this.x, this.y);
    ctx.closePath();

    ctx.fillStyle = this.bodyColour;
    ctx.fill();

    // Blue shape
    ctx.beginPath();
    ctx.moveTo(this.x + 30, this.y - 40);
    ctx.lineTo(this.x + 40, this.y - 80);
    ctx.lineTo(this.x + 100, this.y - 80);
    ctx.lineTo(this.x + 110, this.y - 40);
    ctx.lineTo(this.x + 30, this.y - 40);
    ctx.closePath();

    ctx.fillStyle = this.windowColour;
    ctx.fill();

    drawCircle(ctx, this.x + 30, this.y, 20, "green");
    drawCircle(ctx, this.x + 110, this.y, 20, "green");

    ctx.fillStyle = "yellow";
    ctx.strokeStyle = "black";
    ctx.lineWidth = 1;
    ctx.font = "30px Arial";

    const numberText = String(this.carNumber);

    ctx.fillText(numberText, this.x + 60, this.y - 15);
    ctx.strokeText(numberText, this.x + 60, this.y - 15);
  }

  hasFinished(finishedLineX: number): boolean {
    if (this.x + this.carWidth >= finishedLineX) {
      return true;
    }

    return false;
  }
}
