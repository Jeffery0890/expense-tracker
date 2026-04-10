import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ExpenseService } from '../../services/expense.service';
import { ExpenseItemComponent } from '../expense-item/expense-item';

@Component({
  selector: 'app-expense-list',
  imports: [ExpenseItemComponent, RouterLink],
  templateUrl: './expense-list.html'
})
export class ExpenseListComponent {
  expenseService = inject(ExpenseService);

  get expenses() {
    return this.expenseService.expenses();
  }

  onDelete(id: string) {
    this.expenseService.deleteExpense(id);
  }
}