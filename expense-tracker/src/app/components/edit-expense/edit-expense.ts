import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ExpenseService } from '../../services/expense.service';
import { Expense, ExpenseCategory } from '../../models/expense';

@Component({
  selector: 'app-edit-expense',
  imports: [FormsModule],
  templateUrl: './edit-expense.html'
})
export class EditExpenseComponent implements OnInit {
  expenseService = inject(ExpenseService);
  route = inject(ActivatedRoute);
  router = inject(Router);

  title = '';
  amount: number | null = null;
  category: ExpenseCategory = 'Food';
  expenseId = '';

  get categories() {
    return this.expenseService.categories();
  }

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id') ?? '';
    const expense = this.expenseService.getExpenseById(id);
    if (!expense) {
      this.router.navigate(['/expenses']);
      return;
    }
    this.expenseId = id;
    this.title = expense.title;
    this.amount = expense.amount;
    this.category = expense.category;
  }

  onSubmit() {
    if (!this.title.trim() || !this.amount || this.amount <= 0) return;
    const updated: Expense = {
      id: this.expenseId,
      title: this.title.trim(),
      amount: this.amount,
      category: this.category
    };
    this.expenseService.editExpense(updated);
    this.router.navigate(['/expenses']);
  }
}