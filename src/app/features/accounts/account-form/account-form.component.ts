import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';

import { AccountsApiService } from '../../../core/api/accounts-api.service';
import { AwsAccount, CreateAwsAccountRequest, UpdateAwsAccountRequest, ApiResponse } from '../../../core/models';

@Component({
  selector: 'app-account-form',
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule],
  template: `
    <div class="rounded-sm border border-stroke bg-white px-5 pt-6 pb-2.5 shadow-default dark:border-strokedark dark:bg-gray-800 sm:px-7.5 xl:pb-1">
      <div class="mb-6">
        <h2 class="text-title-md2 font-bold text-black dark:text-white">
          {{ isEditMode() ? 'Edit AWS Account' : 'Create AWS Account' }}
        </h2>
        <p class="text-meta-3 dark:text-gray-400">
          {{ isEditMode() ? 'Update account information' : 'Add a new AWS account to monitor' }}
        </p>
      </div>

      <!-- Loading state -->
      <div *ngIf="loading()" class="flex justify-center py-10">
        <div class="h-16 w-16 animate-spin rounded-full border-4 border-solid border-primary border-t-transparent"></div>
      </div>

      <!-- Form -->
      <form *ngIf="!loading()" [formGroup]="accountForm" (ngSubmit)="onSubmit()" class="space-y-6">
        
        <!-- Account ID -->
        <div>
          <label class="mb-2.5 block text-black dark:text-white">
            Account ID <span class="text-red-500">*</span>
          </label>
          <input
            type="text"
            formControlName="account_id"
            placeholder="123456789012"
            maxlength="12"
            [readonly]="isEditMode()"
            class="w-full rounded border-[1.5px] border-stroke bg-transparent py-3 px-5 font-medium outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary"
            [class.border-red-500]="accountForm.get('account_id')?.invalid && accountForm.get('account_id')?.touched"
          />
          <div *ngIf="accountForm.get('account_id')?.invalid && accountForm.get('account_id')?.touched" class="mt-1 text-sm text-red-500">
            <div *ngIf="accountForm.get('account_id')?.errors?.['required']">Account ID is required</div>
            <div *ngIf="accountForm.get('account_id')?.errors?.['pattern']">Account ID must be exactly 12 digits</div>
          </div>
        </div>

        <!-- Account Name -->
        <div>
          <label class="mb-2.5 block text-black dark:text-white">
            Account Name <span class="text-red-500">*</span>
          </label>
          <input
            type="text"
            formControlName="account_name"
            placeholder="Production Account"
            class="w-full rounded border-[1.5px] border-stroke bg-transparent py-3 px-5 font-medium outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary"
            [class.border-red-500]="accountForm.get('account_name')?.invalid && accountForm.get('account_name')?.touched"
          />
          <div *ngIf="accountForm.get('account_name')?.invalid && accountForm.get('account_name')?.touched" class="mt-1 text-sm text-red-500">
            <div *ngIf="accountForm.get('account_name')?.errors?.['required']">Account name is required</div>
            <div *ngIf="accountForm.get('account_name')?.errors?.['minlength']">Account name must be at least 3 characters</div>
          </div>
        </div>

        <!-- Account Alias -->
        <div>
          <label class="mb-2.5 block text-black dark:text-white">
            Account Alias
          </label>
          <input
            type="text"
            formControlName="account_alias"
            placeholder="prod-env"
            class="w-full rounded border-[1.5px] border-stroke bg-transparent py-3 px-5 font-medium outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary"
          />
          <p class="mt-1 text-sm text-meta-3 dark:text-gray-400">Optional friendly name for the account</p>
        </div>

        <!-- Region -->
        <div>
          <label class="mb-2.5 block text-black dark:text-white">
            Primary Region <span class="text-red-500">*</span>
          </label>
          <select
            formControlName="region"
            class="w-full rounded border-[1.5px] border-stroke bg-transparent py-3 px-5 font-medium outline-none transition focus:border-primary active:border-primary dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary"
            [class.border-red-500]="accountForm.get('region')?.invalid && accountForm.get('region')?.touched"
          >
            <option value="">Select a region</option>
            <option *ngFor="let region of availableRegions" [value]="region.value">
              {{ region.label }}
            </option>
          </select>
          <div *ngIf="accountForm.get('region')?.invalid && accountForm.get('region')?.touched" class="mt-1 text-sm text-red-500">
            <div *ngIf="accountForm.get('region')?.errors?.['required']">Region is required</div>
          </div>
        </div>

        <!-- Created By (only for create mode) -->
        <div *ngIf="!isEditMode()">
          <label class="mb-2.5 block text-black dark:text-white">
            Created By <span class="text-red-500">*</span>
          </label>
          <input
            type="text"
            formControlName="created_by"
            placeholder="your.email@company.com"
            class="w-full rounded border-[1.5px] border-stroke bg-transparent py-3 px-5 font-medium outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary"
            [class.border-red-500]="accountForm.get('created_by')?.invalid && accountForm.get('created_by')?.touched"
          />
          <div *ngIf="accountForm.get('created_by')?.invalid && accountForm.get('created_by')?.touched" class="mt-1 text-sm text-red-500">
            <div *ngIf="accountForm.get('created_by')?.errors?.['required']">Created by is required</div>
            <div *ngIf="accountForm.get('created_by')?.errors?.['email']">Please enter a valid email address</div>
          </div>
        </div>

        <!-- Is Active (only for edit mode) -->
        <div *ngIf="isEditMode()">
          <label class="flex cursor-pointer select-none items-center">
            <div class="relative">
              <input
                type="checkbox"
                formControlName="is_active"
                class="sr-only"
              />
              <div
                class="box block h-8 w-14 rounded-full"
                [class]="accountForm.get('is_active')?.value ? 'bg-primary' : 'bg-dark dark:bg-strokedark'"
              >
              </div>
              <div
                class="dot absolute left-1 top-1 h-6 w-6 rounded-full bg-white transition"
                [class]="accountForm.get('is_active')?.value ? 'translate-x-6' : ''"
              >
              </div>
            </div>
            <span class="ml-3 text-black dark:text-white">Account is active</span>
          </label>
        </div>

        <!-- Error Message -->
        <div *ngIf="errorMessage()" class="rounded-md bg-red-50 p-4 dark:bg-red-900/20">
          <p class="text-sm text-red-800 dark:text-red-200">{{ errorMessage() }}</p>
        </div>

        <!-- Success Message -->
        <div *ngIf="successMessage()" class="rounded-md bg-green-50 p-4 dark:bg-green-900/20">
          <p class="text-sm text-green-800 dark:text-green-200">{{ successMessage() }}</p>
        </div>

        <!-- Form Actions -->
        <div class="flex items-center justify-between border-t border-stroke pt-6 dark:border-strokedark">
          <button
            type="button"
            routerLink="/accounts"
            class="inline-flex items-center justify-center rounded-md border border-stroke py-4 px-10 text-center font-medium text-black hover:bg-opacity-90 dark:border-strokedark dark:text-white"
          >
            Cancel
          </button>
          
          <button
            type="submit"
            [disabled]="accountForm.invalid || submitting()"
            class="inline-flex items-center justify-center rounded-md bg-primary py-4 px-10 text-center font-medium text-white hover:bg-opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <div *ngIf="submitting()" class="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
            {{ isEditMode() ? 'Update Account' : 'Create Account' }}
          </button>
        </div>
      </form>
    </div>
  `
})
export class AccountFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private accountsApi = inject(AccountsApiService);

  accountForm: FormGroup;
  loading = signal(false);
  submitting = signal(false);
  errorMessage = signal('');
  successMessage = signal('');
  isEditMode = signal(false);
  accountId = signal<string | null>(null);

  availableRegions = [
    { value: 'us-east-1', label: 'US East (N. Virginia)' },
    { value: 'us-east-2', label: 'US East (Ohio)' },
    { value: 'us-west-1', label: 'US West (N. California)' },
    { value: 'us-west-2', label: 'US West (Oregon)' },
    { value: 'eu-west-1', label: 'Europe (Ireland)' },
    { value: 'eu-west-2', label: 'Europe (London)' },
    { value: 'eu-central-1', label: 'Europe (Frankfurt)' },
    { value: 'ap-southeast-1', label: 'Asia Pacific (Singapore)' },
    { value: 'ap-southeast-2', label: 'Asia Pacific (Sydney)' },
    { value: 'ap-northeast-1', label: 'Asia Pacific (Tokyo)' }
  ];

  constructor() {
    this.accountForm = this.fb.group({
      account_id: ['', [Validators.required, Validators.pattern(/^\d{12}$/)]],
      account_name: ['', [Validators.required, Validators.minLength(3)]],
      account_alias: [''],
      region: ['', Validators.required],
      created_by: ['', [Validators.required, Validators.email]],
      is_active: [true]
    });
  }

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id && id !== 'create') {
      this.isEditMode.set(true);
      this.accountId.set(id);
      this.loadAccount(id);
      // Remove created_by validation for edit mode
      this.accountForm.get('created_by')?.clearValidators();
      this.accountForm.get('created_by')?.updateValueAndValidity();
    }
  }

  private loadAccount(id: string) {
    this.loading.set(true);
    this.accountsApi.getById(id).subscribe({
      next: (response: ApiResponse<AwsAccount>) => {
        const account = response.data;
        this.accountForm.patchValue({
          account_id: account.account_id,
          account_name: account.account_name,
          account_alias: account.account_alias,
          region: account.region,
          is_active: account.is_active
        });
        this.loading.set(false);
      },
      error: (error) => {
        console.error('Error loading account:', error);
        this.errorMessage.set('Failed to load account. Please try again.');
        this.loading.set(false);
      }
    });
  }

  onSubmit() {
    if (this.accountForm.invalid) {
      this.markFormGroupTouched();
      return;
    }

    this.submitting.set(true);
    this.errorMessage.set('');
    this.successMessage.set('');

    if (this.isEditMode()) {
      this.updateAccount();
    } else {
      this.createAccount();
    }
  }

  private createAccount() {
    const formValue = this.accountForm.value;
    const request: CreateAwsAccountRequest = {
      account_id: formValue.account_id,
      account_name: formValue.account_name,
      account_alias: formValue.account_alias,
      region: formValue.region,
      created_by: formValue.created_by
    };

    this.accountsApi.create(request).subscribe({
      next: (response: ApiResponse<AwsAccount>) => {
        this.successMessage.set('Account created successfully!');
        this.submitting.set(false);
        // Redirect to accounts list after 2 seconds
        setTimeout(() => {
          this.router.navigate(['/accounts']);
        }, 2000);
      },
      error: (error) => {
        console.error('Error creating account:', error);
        this.errorMessage.set('Failed to create account. Please try again.');
        this.submitting.set(false);
      }
    });
  }

  private updateAccount() {
    const formValue = this.accountForm.value;
    const request: UpdateAwsAccountRequest = {
      account_name: formValue.account_name,
      account_alias: formValue.account_alias,
      region: formValue.region,
      is_active: formValue.is_active
    };

    this.accountsApi.update(this.accountId()!, request).subscribe({
      next: (response: ApiResponse<AwsAccount>) => {
        this.successMessage.set('Account updated successfully!');
        this.submitting.set(false);
        // Redirect to accounts list after 2 seconds
        setTimeout(() => {
          this.router.navigate(['/accounts']);
        }, 2000);
      },
      error: (error) => {
        console.error('Error updating account:', error);
        this.errorMessage.set('Failed to update account. Please try again.');
        this.submitting.set(false);
      }
    });
  }

  private markFormGroupTouched() {
    Object.keys(this.accountForm.controls).forEach(key => {
      const control = this.accountForm.get(key);
      control?.markAsTouched();
    });
  }
}