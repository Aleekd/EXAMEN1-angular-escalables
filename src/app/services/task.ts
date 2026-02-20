import { Injectable, signal } from '@angular/core';
import { Task } from '../interface/task';

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  
  tasks = signal<Task[]>([]);

  addTask(newTask: Task) {
    this.tasks.update(tasks => [...tasks, newTask]);
  }
}