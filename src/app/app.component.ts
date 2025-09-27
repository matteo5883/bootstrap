import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

interface Task {
  title: string;
  isCanceled: boolean;
}

@Component({
  selector: 'app-root',
  imports: [CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  tasks: Task[] = [
    { title: 'Go home', isCanceled: false },
    { title: 'Take a nap', isCanceled: false },
    { title: 'Start learning Angular with Sabuj', isCanceled: false },
  ];

  clearToDo() {
    let doClear = confirm('Are you sure you want to clear the entire list?');
    if (doClear) this.tasks.splice(0);
  }

  addTask(input: HTMLInputElement) {
    const newTask = input.value;
    if (newTask === '') return;
    input.value = '';
    this.tasks.push({ title: newTask, isCanceled: false });
  }

  cancelTask(index: number) {
    if (this.tasks[index].isCanceled) this.tasks[index].isCanceled = false;
    else this.tasks[index].isCanceled = true;
  }

  deleteTask(index: number) {
    let doDelete = confirm('Are you sure you want to delete this task?');
    if (doDelete) this.tasks.splice(index, 1);
  }

  editTask(index: number) {
    const title = this.tasks[index].title;
    let result = prompt('Edit task title:', title);
    if (result !== null && result != '') this.tasks[index].title = result;
  }
}
