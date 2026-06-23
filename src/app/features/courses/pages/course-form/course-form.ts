import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MessageService } from 'primeng/api';
import { InputNumberModule } from 'primeng/inputnumber';
import { TextareaModule } from 'primeng/textarea';
import { SkeletonComponent } from '../../../../shared/components/skeleton/skeleton.component';
import { CourseService } from '../../services/course.service';
import { ButtonComponent } from '../../../../shared/components/button/button.component';
import { InputComponent } from '../../../../shared/components/input/input.component';
import { SelectComponent } from '../../../../shared/components/select/select.component';

@Component({
  selector: 'app-course-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, InputNumberModule, TextareaModule, SkeletonComponent, ButtonComponent, InputComponent, SelectComponent],
  templateUrl: './course-form.html',
  styleUrl: './course-form.css'
})
export class CourseFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private courseService = inject(CourseService);
  private messageService = inject(MessageService);

  isEditMode = signal(false);
  courseId = signal<string | null>(null);
  isLoading = signal(false);
  isSaving = signal(false);

  statusOptions = [
    { label: 'Active', value: 'Active' },
    { label: 'Draft', value: 'Draft' },
    { label: 'Archived', value: 'Archived' }
  ];

  courseForm = this.fb.group({
    courseName: ['', [Validators.required, Validators.minLength(3)]],
    instructorName: ['', Validators.required],
    category: ['', Validators.required],
    duration: [0, [Validators.required, Validators.min(1)]],
    price: [0, [Validators.required, Validators.min(0)]],
    status: ['Draft', Validators.required],
    description: ['', Validators.maxLength(500)]
  });

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode.set(true);
      this.courseId.set(id);
      this.loadCourse(id);
    }
  }

  loadCourse(id: string) {
    this.isLoading.set(true);
    this.courseService.getCourseById(id).subscribe({
      next: (course) => {
        this.courseForm.patchValue(course);
        this.isLoading.set(false);
      },
      error: () => {
        this.isLoading.set(false);
        this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Course not found' });
        this.goBack();
      }
    });
  }

  onSubmit() {
    if (this.courseForm.invalid) {
      this.courseForm.markAllAsTouched();
      return;
    }

    this.isSaving.set(true);
    const formValue = this.courseForm.value as any;

    if (!this.isEditMode()) {
      formValue.createdDate = new Date().toISOString();
      formValue.id = crypto.randomUUID().substring(0, 8);
    } else {
      formValue.id = this.courseId();
    }

    const request$ = this.isEditMode()
      ? this.courseService.updateCourse(formValue)
      : this.courseService.addCourse(formValue);

    request$.subscribe({
      next: () => {
        this.isSaving.set(false);
        this.messageService.add({
          severity: 'success',
          summary: 'نجاح',
          detail: `تم ${this.isEditMode() ? 'تعديل' : 'إضافة'} الدورة بنجاح`
        });
        this.goBack();
      },
      error: () => {
        this.isSaving.set(false);
      }
    });
  }

  goBack() {
    this.router.navigate(['/courses']);
  }

  isFieldInvalid(field: string): boolean {
    const control = this.courseForm.get(field);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  getCourseNameError(): string | null {
    const control = this.courseForm.get('courseName');
    if (!this.isFieldInvalid('courseName')) return null;
    if (control?.hasError('required')) return 'اسم الدورة مطلوب.';
    if (control?.hasError('minlength')) return 'يجب أن يكون اسم الدورة 3 أحرف على الأقل.';
    return null;
  }
}
