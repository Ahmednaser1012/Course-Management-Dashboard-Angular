import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormControl } from '@angular/forms';
import { Router } from '@angular/router';
import { ConfirmationService, MessageService } from 'primeng/api';

import { CourseService } from '../../services/course.service';
import { Course } from '../../models/course.model';
import { Table, TableColumn } from '../../../../shared/components/table/table';
import { ButtonComponent } from '../../../../shared/components/button/button.component';
import { FilterBarComponent } from '../../../../shared/components/filter-bar/filter-bar.component';

@Component({
  selector: 'app-courses-list',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, Table, ButtonComponent, FilterBarComponent],
  templateUrl: './courses-list.html',
  styleUrl: './courses-list.css'
})
export class CoursesListComponent implements OnInit {
  private courseService = inject(CourseService);
  private router = inject(Router);
  private confirmationService = inject(ConfirmationService);
  private messageService = inject(MessageService);

  courses = signal<Course[]>([]);
  isLoading = signal(false);

  searchControl = new FormControl('');
  statusControl = new FormControl('');

  statusOptions = [
    { label: 'Active', value: 'Active' },
    { label: 'Draft', value: 'Draft' },
    { label: 'Archived', value: 'Archived' }
  ];

  columns: TableColumn[] = [
    { field: 'courseName', header: 'اسم الدورة', type: 'text' },
    { field: 'instructorName', header: 'المدرب', type: 'text' },
    { field: 'category', header: 'التصنيف', type: 'text' },
    { field: 'price', header: 'السعر', type: 'currency' },
    { field: 'status', header: 'الحالة', type: 'status' }
  ];

  filteredCourses = computed(() => {
    const search = this.searchControl.value?.toLowerCase() || '';
    const status = this.statusControl.value?.toLowerCase() || '';

    return this.courses().filter(course => {
      const matchSearch = course.courseName.toLowerCase().includes(search) ||
        course.instructorName.toLowerCase().includes(search);
      const matchStatus = status ? course.status?.toLowerCase() === status : true;
      return matchSearch && matchStatus;
    });
  });

  ngOnInit() {
    this.loadCourses();

    this.searchControl.valueChanges.subscribe(() => {
      this.searchQuery.set(this.searchControl.value || '');
    });

    this.statusControl.valueChanges.subscribe(() => {
      this.statusQuery.set(this.statusControl.value || '');
    });
  }

  searchQuery = signal('');
  statusQuery = signal('');

  filteredCoursesSignal = computed(() => {
    const search = this.searchQuery().toLowerCase();
    const status = this.statusQuery().toLowerCase();

    return this.courses().filter(course => {
      const matchSearch = course.courseName.toLowerCase().includes(search) ||
        course.instructorName.toLowerCase().includes(search);
      const matchStatus = status ? course.status?.toLowerCase() === status : true;
      return matchSearch && matchStatus;
    });
  });

  loadCourses() {
    this.isLoading.set(true);
    this.courseService.getCourses().subscribe({
      next: (data) => {
        this.courses.set(data);
        this.isLoading.set(false);
      },
      error: () => {
        this.isLoading.set(false);
      }
    });
  }

  addCourse() {
    this.router.navigate(['/courses/add']);
  }

  viewCourse(course: Course) {
    this.router.navigate(['/courses', course.id]);
  }

  editCourse(course: Course) {
    this.router.navigate(['/courses/edit', course.id]);
  }

  confirmDelete(course: Course) {
    this.confirmationService.confirm({
      message: `هل تريد بالتأكيد حذف دورة (${course.courseName})؟`,
      header: 'تأكيد الحذف',
      icon: 'pi pi-exclamation-triangle text-red-500',
      acceptLabel: 'حذف',
      rejectLabel: 'إلغاء',
      acceptButtonStyleClass: 'bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-6 rounded-lg border-none',
      rejectButtonStyleClass: 'bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-2 px-6 rounded-lg border-none mr-3',
      acceptIcon: 'none',
      rejectIcon: 'none',
      accept: () => {
        this.deleteCourse(course.id);
      }
    });
  }

  deleteCourse(id: string) {
    this.courseService.deleteCourse(id).subscribe({
      next: () => {
        this.messageService.add({ severity: 'success', summary: 'نجاح', detail: 'تم حذف الدورة بنجاح' });
        this.loadCourses();
      }
    });
  }
}
