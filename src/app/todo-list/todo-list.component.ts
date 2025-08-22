import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-todo-list',
  imports: [CommonModule, FormsModule],

  templateUrl: './todo-list.component.html',
  styleUrl: './todo-list.component.scss',
})
export class TodoListComponent {
  tasks: string[] = [];
  newTasks: string = '';
  completedTasks: number = 0;

  addTask() {
    if (!this.newTasks.trim()) {
      return;
    }
    this.tasks.push(this.newTasks);
    this.newTasks = '';
  }

  removeTask(index: number) {
    this.tasks.splice(index, 1);
  }
}
