import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/courses-list/courses-list').then((m) => m.CoursesListComponent),
  },
  {
    path: 'add',
    loadComponent: () => import('./pages/course-form/course-form').then((m) => m.CourseFormComponent),
  },
  {
    path: 'edit/:id',
    loadComponent: () => import('./pages/course-form/course-form').then((m) => m.CourseFormComponent),
  },
  {
    path: ':id',
    loadComponent: () => import('./pages/course-details/course-details').then((m) => m.CourseDetailsComponent),
  }
];
