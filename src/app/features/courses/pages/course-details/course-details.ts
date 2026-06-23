import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { TagModule } from 'primeng/tag';
import { SkeletonComponent } from '../../../../shared/components/skeleton/skeleton.component';
import { CourseService } from '../../services/course.service';
import { Course } from '../../models/course.model';
import { ButtonComponent } from '../../../../shared/components/button/button.component';

@Component({
  selector: 'app-course-details',
  standalone: true,
  imports: [CommonModule, TagModule, SkeletonComponent, ButtonComponent],
  templateUrl: './course-details.html',
  styleUrl: './course-details.css'
})
export class CourseDetailsComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private courseService = inject(CourseService);

  course = signal<Course | null>(null);
  isLoading = signal(true);

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.courseService.getCourseById(id).subscribe({
        next: (data) => {
          this.course.set(data);
          this.isLoading.set(false);
        },
        error: () => {
          this.isLoading.set(false);
          this.goBack();
        }
      });
    } else {
      this.goBack();
    }
  }

  goBack() {
    this.router.navigate(['/courses']);
  }

  getSeverity(status: string | undefined): 'success' | 'warn' | 'danger' | 'info' {
    switch (status?.toLowerCase()) {
      case 'active': return 'success';
      case 'draft': return 'warn';
      case 'archived': return 'danger';
      default: return 'info';
    }
  }
}
