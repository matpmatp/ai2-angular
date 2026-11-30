import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-list',
  imports: [FormsModule],
  templateUrl: './list.html',
  styleUrl: './list.css',
})
export class List {
  text = '';
  items: string[] = [];

  add(): void {
    if (!this.text.trim()) {
      return;
    }

    this.items.push(this.text);
    this.text = '';
  }

  remove(index: number): void {
    this.items.splice(index, 1);
  }
}
