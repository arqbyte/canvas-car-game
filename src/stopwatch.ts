export class Stopwatch {
  private startTime: number = 0;
  private endTime: number = 0;

  start(): void {
    this.startTime = performance.now();
    this.endTime = 0;
  }

  stop(): void {
    this.endTime = performance.now();
  }

  getElapsedSeconds(): number {
    const currentEnd = this.endTime === 0 ? performance.now() : this.endTime;
    return (currentEnd - this.startTime) / 1000;
  }
}
