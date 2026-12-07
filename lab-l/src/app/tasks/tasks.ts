import { Component, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Task } from '../task';
import { Tasks as TasksService } from '../tasks';
import { FormsModule } from '@angular/forms';
import { forkJoin } from 'rxjs';

@Component({
  selector: 'app-tasks',
  imports: [DatePipe, FormsModule],
  templateUrl: './tasks.html',
  styleUrl: './tasks.css'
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

}
