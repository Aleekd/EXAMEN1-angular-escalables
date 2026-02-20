import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Task } from '../../interface/task';

@Component({
  selector: 'app-task-card',
  standalone: true,
  imports: [CommonModule],
  styleUrl: './task-card.css', 
  template: `
    <div class="card" [ngClass]="{'tachado': task().completed}">
      <h3 [ngClass]="{
        'high': task().priority === 'High',
        'medium': task().priority === 'Medium',
        'low': task().priority === 'Low'
      }">
        {{ task().title }} - {{ task().priority }}
      </h3>
    </div>
  `
})
export class TaskCardComponent {
  task = input.required<Task>();
}