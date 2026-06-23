import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DialogModule } from 'primeng/dialog';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-confirmation-modal',
  imports: [CommonModule, DialogModule, ButtonModule],
  templateUrl: './confirmation-modal.html',
  styleUrl: './confirmation-modal.css',
})
export class ConfirmationModal {
  @Input() visible: boolean = false;
  @Input() title: string = 'تأكيد الإجراء';
  @Input() message: string = 'هل أنت متأكد من رغبتك في المتابعة؟';
  @Input() confirmLabel: string = 'تأكيد';
  @Input() cancelLabel: string = 'إلغاء';
  @Input() loading: boolean = false;
  @Input() severity: 'success' | 'info' | 'warn' | 'danger' | 'help' | 'primary' | 'secondary' | 'contrast' = 'danger';

  @Output() visibleChange = new EventEmitter<boolean>();
  @Output() confirm = new EventEmitter<void>();
  @Output() cancel = new EventEmitter<void>();

  onHide() {
    this.visibleChange.emit(false);
    this.cancel.emit();
  }

  onConfirm() {
    this.confirm.emit();
  }
}
