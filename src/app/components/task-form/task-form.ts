import { Component, output } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Task } from '../../interface/task';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './task-form.html',
})
export class TaskFormComponent {
  taskForm: FormGroup;
  taskAdded = output<Task>(); 

  constructor(private fb: FormBuilder) {
    this.taskForm = this.fb.group({
      title: ['', Validators.required],
      priority: ['Low', Validators.required],
      completed: [false]
    });
  }

  onSubmit() {
    if (this.taskForm.valid) {
      this.taskAdded.emit(this.taskForm.value as Task);
      this.taskForm.reset({ priority: 'Low', completed: false });
    } else {
      this.taskForm.markAllAsTouched();
    }
  }
}