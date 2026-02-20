import { Component, inject, computed, signal } from '@angular/core';
import { TaskService } from './services/task';
import { TaskFormComponent } from './components/task-form/task-form';
import { TaskControlsComponent } from './components/task-controls/task-controls';
import { TaskCardComponent } from './components/task-card/task-card';
import { Task } from './interface/task';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TaskFormComponent, TaskControlsComponent, TaskCardComponent],
  templateUrl: './app.html', // Ojo aquí, debe coincidir con tu archivo HTML
})
export class App {
  // Inyectamos el servicio
  taskService = inject(TaskService);

  // Signal local para saber qué filtro está activo
  currentFilter = signal<'completed' | 'pending' | 'all'>('all');

  // Computed para filtrar las tareas reactivamente según el botón presionado
  filteredTasks = computed(() => {
    const tasks = this.taskService.tasks();
    const filter = this.currentFilter();

    if (filter === 'completed') return tasks.filter(t => t.completed);
    if (filter === 'pending') return tasks.filter(t => !t.completed);
    return tasks; // 'all'
  });

  // Requerimiento 2: Recibe la tarea del hijo y la guarda
  onTaskAdded(task: Task) {
    this.taskService.addTask(task);
  }

  // Requerimiento 3: Recibe el filtro seleccionado del hijo
  onFilterChanged(filter: 'completed' | 'pending' | 'all') {
    this.currentFilter.set(filter);
  }
}