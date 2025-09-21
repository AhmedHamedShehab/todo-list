import { NgFor, NgIf, NgClass } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { TaskSliderComponent } from './task-slider/task-slider.component';

export interface Task {
  taskName: string;
  isCompleted: boolean;
  isReadOnly: boolean;
}

@Component({
  selector: 'app-todolist',
  standalone: true,
  imports: [
    FormsModule,
    NgClass,
    NgIf,
    TaskSliderComponent
],
  templateUrl: './todolist.component.html',
  styleUrl: './todolist.component.css'
})
export class TodolistComponent {
  count = signal<number>(0);
  taskArray: Task[] = [
    { taskName: "Brush teeth", isCompleted: false, isReadOnly: true },
    { taskName: "Go for a run", isCompleted: false, isReadOnly: true },
    { taskName: "Learn Angular", isCompleted: false, isReadOnly: true },
    { taskName: "Read a book", isCompleted: true, isReadOnly: true },
    { taskName: "Buy groceries", isCompleted: false, isReadOnly: true },
    { taskName: "Call Mom", isCompleted: false, isReadOnly: true }
  ];

  searchTerm: string = ''; // New property for search term

  constructor() {
    this.updateCount();
  }

  // Getter to filter tasks based on searchTerm
  get filteredTaskArray(): Task[] {
    if (!this.searchTerm) {
      return this.taskArray;
    }
    return this.taskArray.filter(task =>
      task.taskName.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  onSubmit(form: NgForm) {
    if (form.valid) {
      this.taskArray.push({
        taskName: form.controls['newTask'].value,
        isCompleted: false,
        isReadOnly: true
      });
      this.updateCount();
      form.reset();
    }
  }

  updateCount() {
    this.count.set(this.taskArray.length);
  }

  onDelete(index: number) {
    // Need to delete from original array, not filtered one
    const originalIndex = this.taskArray.findIndex(task => task === this.filteredTaskArray[index]);
    if (originalIndex > -1) {
      this.taskArray.splice(originalIndex, 1);
      this.updateCount();
    }
  }

  onEdit(index: number) {
     // Need to edit original task
    const originalIndex = this.taskArray.findIndex(task => task === this.filteredTaskArray[index]);
    if (originalIndex > -1) {
      this.taskArray[originalIndex].isReadOnly = false;
    }
  }

  onSave(index: number, newTaskName: string) {
    if (newTaskName && newTaskName.trim() !== '') {
       // Need to save to original task
      const originalIndex = this.taskArray.findIndex(task => task === this.filteredTaskArray[index]);
      if (originalIndex > -1) {
        this.taskArray[originalIndex].taskName = newTaskName;
        this.taskArray[originalIndex].isReadOnly = true;
      }
    } else {
      alert('Task name cannot be empty!');
    }
  }

  onCheck(index: number) {
     // Need to check original task
    const originalIndex = this.taskArray.findIndex(task => task === this.filteredTaskArray[index]);
    if (originalIndex > -1) {
      this.taskArray[originalIndex].isCompleted = !this.taskArray[originalIndex].isCompleted;
    }
  }
}
