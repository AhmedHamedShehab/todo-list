import { Component, Input, signal } from '@angular/core';
import { CommonModule, NgClass } from '@angular/common'; // Import NgClass explicitly
import { FormsModule } from '@angular/forms'; // Only if you plan to have forms within the slider itself
import { Task } from '../todolist.component'; // Import Task interface from todolist.component

@Component({
  selector: 'app-task-slider',
  standalone: true,
  imports: [CommonModule, FormsModule, NgClass], // Make sure CommonModule and NgClass are imported
  templateUrl: './task-slider.component.html',
  styleUrls: ['./task-slider.component.css']
})
export class TaskSliderComponent {
  @Input() tasks: Task[] = []; // Input to receive tasks from the parent component
  currentIndex = signal<number>(0);

  goToPrevious() {
    if (this.tasks.length === 0) return;
    this.currentIndex.update(current =>
      current === 0 ? this.tasks.length - 1 : current - 1
    );
  }

  goToNext() {
    if (this.tasks.length === 0) return;
    this.currentIndex.update(current =>
      current === this.tasks.length - 1 ? 0 : current + 1
    );
  }
}
