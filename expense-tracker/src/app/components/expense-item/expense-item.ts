import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Expense } from '../../models/expense';

@Component({
  selector: 'app-expense-item',
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './expense-item.html'
})
export class ExpenseItemComponent {
  @Input() expense!: Expense;
  @Output() deleteExpense = new EventEmitter<string>();

  get isHighExpense(): boolean {
    return this.expense.amount > 500;
  }

  get categoryColor(): string {
    const colors: Record<string, string> = {
      Work: '#0d6efd',
      Personal: '#6f42c1',
      Grocery: '#198754',
      Utilities: '#fd7e14',
      Shopping: '#e83e8c',
      Travel: '#20c997',
      Food: '#ffc107'
    };
    return colors[this.expense.category] ?? '#6c757d';
  }

  onDelete() {
    this.deleteExpense.emit(this.expense.id);
  }
}