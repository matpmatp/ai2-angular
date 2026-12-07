import { Component, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Task } from '../task';
import { Tasks as TasksService } from '../tasks';
import { FormsModule } from '@angular/forms';
import { forkJoin } from 'rxjs';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { provideNativeDateAdapter } from '@angular/material/core';
import { MatCardModule } from '@angular/material/card';
@Component({
  selector: 'app-tasks',
  imports: [DatePipe, FormsModule, MatButtonModule, MatCheckboxModule, MatFormFieldModule, MatInputModule, MatDatepickerModule, MatCardModule],
  templateUrl: './tasks.html',
  styleUrl: './tasks.css',
  providers: [provideNativeDateAdapter()],
})
export class Tasks implements OnInit {
  tasks: Task[] = [];

  newTask: Task = {
    completed: false,
    archived: false
  };

  constructor(
    private tasksService: TasksService
  ) {}

  ngOnInit(): void {
    this.tasksService.index(false).subscribe((tasks) => {
      this.tasks = tasks;
    });
  }

  addTask(): void {
    if (!this.newTask.title?.trim()) {
      return;
    }

    this.tasksService.post(this.newTask).subscribe(() => {
      this.newTask = {
        completed: false,
        archived: false
      };

      this.ngOnInit();
    });
  }
  handleChange(task: Task): void {
    this.tasksService.put(task).subscribe();
  }

  archiveCompleted(): void {
    const completedTasks = this.tasks.filter(
      (task) => task.completed
    );

    if (completedTasks.length === 0) {
      return;
    }

    const requests = completedTasks.map((task) =>
      this.tasksService.put({
        ...task,
        archived: true
      })
    );

    forkJoin(requests).subscribe(() => {
      this.ngOnInit();
    });
  }

  canAddTask(): boolean {
    return (this.newTask.title?.trim().length ?? 0) > 0;
  }

  canArchiveCompleted(): boolean {
    return this.tasks.some(
      (task) => task.completed === true
    );
  }
}
