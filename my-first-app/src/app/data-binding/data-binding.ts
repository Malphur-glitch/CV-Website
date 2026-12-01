import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-data-binding',
  imports: [FormsModule],
  templateUrl: './data-binding.html',
  styleUrl: './data-binding.css'
})
export class DataBinding {
  // 1. Interpolation
  pageTitle = 'Data Binding';
  skills = ['HTML and CSS', 'JavaScript', 'TypeScript', 'Angular'];

  // 2 and 3. Property binding and event binding
  skillName = 'Angular';
  skillLevel = 40;

  increase() {
    this.skillLevel = Math.min(this.skillLevel + 10, 100);
  }

  decrease() {
    this.skillLevel = Math.max(this.skillLevel - 10, 0);
  }

  // 4. Two-way binding
  visitorName = '';
  visitorMessage = '';

    // 5. Class and style binding (campfire)
  fireLit = false;
  firewood = 50;

  toggleFire() {
    this.fireLit = !this.fireLit;
  }

  get fireStatus() {
    if (!this.fireLit) return 'The fire is out. It is getting cold.';
    if (this.firewood < 30) return 'Low embers. Add more wood.';
    if (this.firewood < 70) return 'A steady, cozy fire.';
    return 'A roaring bonfire!';
  }
}
