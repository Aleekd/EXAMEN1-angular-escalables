import { Component, output } from '@angular/core';

@Component({
  selector: 'app-task-controls',
  standalone: true,
  template: `
    <div style="margin: 20px 0;">
      <button (click)="filterChanged.emit('completed')">Show Completed</button>
      <button (click)="filterChanged.emit('pending')">Show Pending</button>
      <button (click)="filterChanged.emit('all')">Show All</button>
    </div>
  `
})
export class TaskControlsComponent {
 
  filterChanged = output<'completed' | 'pending' | 'all'>();
}