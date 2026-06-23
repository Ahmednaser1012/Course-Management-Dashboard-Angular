import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InputComponent } from '../input/input.component';
import { SelectComponent } from '../select/select.component';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-filter-bar',
  standalone: true,
  imports: [CommonModule, InputComponent, SelectComponent, FormsModule],
  templateUrl: './filter-bar.component.html',
  styleUrl: './filter-bar.component.css'
})
export class FilterBarComponent {
  @Input() searchPlaceholder = 'بحث...';
  @Input() filterPlaceholder = 'تصفية...';
  @Input() filterOptions: any[] = [];
  
  @Input() searchValue: any = '';
  @Input() filterValue: any = null;

  @Output() searchChange = new EventEmitter<string>();
  @Output() filterChange = new EventEmitter<any>();

  onSearchChange(val: string) {
    this.searchValue = val;
    this.searchChange.emit(val);
  }

  onFilterChange(val: any) {
    this.filterValue = val;
    this.filterChange.emit(val);
  }
}
