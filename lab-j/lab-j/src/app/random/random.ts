import { Component, inject, input, signal } from '@angular/core';
import { Random as RandomService } from '../random';

@Component({
  selector: 'app-random',
  imports: [],
  templateUrl: './random.html',
  styleUrl: './random.css',
})
export class Random {
  max = input<number>(10);
  number = signal<number | null>(null);

  private randomService = inject(RandomService);

  draw(): void {
    this.number.set(
      this.randomService.randomNumber(this.max())
    );
  }

  isLowerHalf(): boolean {
    const value = this.number();

    return value !== null && value < 0.5 * this.max();
  }
}
