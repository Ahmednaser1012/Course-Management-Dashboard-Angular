import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';

export interface TableColumn {
  field: string;
  header: string;
  type?: 'text' | 'currency' | 'date' | 'status';
}

@Component({
  selector: 'app-table',
  imports: [CommonModule, TableModule, ButtonModule, TagModule],
  templateUrl: './table.html',
  styleUrl: './table.css',
})
export class Table {
  @Input() data: any[] = [];
  @Input() columns: TableColumn[] = [];
  @Input() loading: boolean = false;
  @Input() showActions: boolean = true;

  @Output() view = new EventEmitter<any>();
  @Output() edit = new EventEmitter<any>();
  @Output() delete = new EventEmitter<any>();

  getSeverity(status: string) {
    switch (status?.toLowerCase()) {
      case 'active':
        return 'success';
      case 'draft':
        return 'warn';
      case 'archived':
        return 'danger';
      default:
        return 'info';
    }
  }
}
