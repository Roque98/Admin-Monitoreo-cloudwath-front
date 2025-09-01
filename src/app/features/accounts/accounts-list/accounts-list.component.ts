import { Component, OnInit, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { AccountsApiService } from '../../../core/api/accounts-api.service';
import { AwsAccount, AccountsQueryParams } from '../../../core/models';

@Component({
  selector: 'app-accounts-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    FormsModule
  ],
  template: `
    <div class="rounded-sm border border-stroke bg-white px-5 pt-6 pb-2.5 shadow-default dark:border-strokedark dark:bg-boxdark sm:px-7.5 xl:pb-1">
      <!-- Header -->
      <div class="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h2 class="text-title-md2 font-bold text-black dark:text-white">
          AWS Accounts
        </h2>
        <button 
          routerLink="/accounts/create"
          class="inline-flex items-center justify-center rounded-md bg-primary py-4 px-10 text-center font-medium text-white hover:bg-opacity-90 lg:px-8 xl:px-10">
          <svg class="fill-current w-4 h-4 mr-2" viewBox="0 0 20 20">
            <path d="M10 2a1 1 0 011 1v6h6a1 1 0 110 2h-6v6a1 1 0 11-2 0v-6H3a1 1 0 110-2h6V3a1 1 0 011-1z"/>
          </svg>
          Add Account
        </button>
      </div>

      <!-- Filters -->
      <div class="mb-6 grid grid-cols-1 gap-4 md:grid-cols-3">
        <div>
          <label class="mb-2.5 block text-black dark:text-white">Search</label>
          <input
            type="text"
            [(ngModel)]="searchQuery"
            (input)="onSearchChange()"
            placeholder="Search accounts..."
            class="w-full rounded border-[1.5px] border-stroke bg-transparent py-3 px-5 font-medium outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary"
          />
        </div>

        <div>
          <label class="mb-2.5 block text-black dark:text-white">Region</label>
          <select
            [(ngModel)]="selectedRegion"
            (change)="onFiltersChange()"
            class="w-full rounded border-[1.5px] border-stroke bg-transparent py-3 px-5 font-medium outline-none transition focus:border-primary active:border-primary dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary"
          >
            <option value="">All Regions</option>
            <option *ngFor="let region of availableRegions" [value]="region">
              {{ region }}
            </option>
          </select>
        </div>

        <div>
          <label class="mb-2.5 block text-black dark:text-white">Status</label>
          <select
            [(ngModel)]="selectedStatus"
            (change)="onFiltersChange()"
            class="w-full rounded border-[1.5px] border-stroke bg-transparent py-3 px-5 font-medium outline-none transition focus:border-primary active:border-primary dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary"
          >
            <option value="">All Status</option>
            <option value="true">Active</option>
            <option value="false">Inactive</option>
          </select>
        </div>
      </div>

      <!-- Loading state -->
      <div *ngIf="loading()" class="flex justify-center py-10">
        <div class="h-16 w-16 animate-spin rounded-full border-4 border-solid border-primary border-t-transparent"></div>
      </div>

      <!-- Data Table -->
      <div *ngIf="!loading()" class="max-w-full overflow-x-auto">
        <table class="w-full table-auto">
          <thead>
            <tr class="bg-gray-2 text-left dark:bg-meta-4">
              <th class="min-w-[220px] py-4 px-4 font-medium text-black dark:text-white xl:pl-11">
                Account ID
              </th>
              <th class="min-w-[150px] py-4 px-4 font-medium text-black dark:text-white">
                Name
              </th>
              <th class="min-w-[120px] py-4 px-4 font-medium text-black dark:text-white">
                Alias
              </th>
              <th class="min-w-[120px] py-4 px-4 font-medium text-black dark:text-white">
                Region
              </th>
              <th class="min-w-[120px] py-4 px-4 font-medium text-black dark:text-white">
                Status
              </th>
              <th class="min-w-[120px] py-4 px-4 font-medium text-black dark:text-white">
                Created
              </th>
              <th class="py-4 px-4 font-medium text-black dark:text-white">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let account of accounts(); trackBy: trackByAccountId" class="border-b border-[#eee] dark:border-strokedark">
              <td class="py-5 px-4 pl-9 xl:pl-11">
                <code class="inline-flex rounded bg-opacity-10 py-1 px-3 text-sm font-medium bg-success text-success">
                  {{ account.account_id }}
                </code>
              </td>
              <td class="py-5 px-4">
                <p class="text-black dark:text-white">{{ account.account_name }}</p>
              </td>
              <td class="py-5 px-4">
                <p class="text-meta-3 dark:text-gray-400">{{ account.account_alias || 'N/A' }}</p>
              </td>
              <td class="py-5 px-4">
                <span class="inline-flex rounded-full bg-opacity-10 py-1 px-3 text-sm font-medium bg-warning text-warning">
                  {{ account.region }}
                </span>
              </td>
              <td class="py-5 px-4">
                <label class="flex cursor-pointer select-none items-center">
                  <div class="relative">
                    <input
                      type="checkbox"
                      [checked]="account.is_active"
                      (change)="toggleAccountStatus(account)"
                      class="sr-only"
                    />
                    <div
                      class="box block h-8 w-14 rounded-full"
                      [class]="account.is_active ? 'bg-primary' : 'bg-dark dark:bg-strokedark'"
                    >
                    </div>
                    <div
                      class="dot absolute left-1 top-1 h-6 w-6 rounded-full bg-white transition"
                      [class]="account.is_active ? 'translate-x-6' : ''"
                    >
                    </div>
                  </div>
                </label>
                <span class="ml-2 text-sm" [class]="account.is_active ? 'text-success' : 'text-danger'">
                  {{ account.is_active ? 'Active' : 'Inactive' }}
                </span>
              </td>
              <td class="py-5 px-4">
                <p class="text-black dark:text-white">{{ account.created_date | date:'short' }}</p>
              </td>
              <td class="py-5 px-4">
                <div class="flex items-center space-x-3.5">
                  <button 
                    [routerLink]="['/accounts/edit', account.account_id]"
                    class="hover:text-primary">
                    <svg class="fill-current" width="18" height="18" viewBox="0 0 18 18">
                      <path d="M8.99981 14.8219C3.43106 14.8219 0.674805 9.50624 0.562305 9.28124C0.47793 9.11249 0.47793 8.88749 0.562305 8.71874C0.674805 8.49374 3.43106 3.20624 8.99981 3.20624C14.5686 3.20624 17.3248 8.49374 17.4373 8.71874C17.5217 8.88749 17.5217 9.11249 17.4373 9.28124C17.3248 9.50624 14.5686 14.8219 8.99981 14.8219ZM1.85605 8.99999C2.4748 10.0406 4.89356 13.2656 8.99981 13.2656C13.1061 13.2656 15.5248 10.0406 16.1436 8.99999C15.5248 7.95936 13.1061 4.73436 8.99981 4.73436C4.89356 4.73436 2.4748 7.95936 1.85605 8.99999Z"/>
                      <path d="M9 11.3906C7.67812 11.3906 6.60938 10.3219 6.60938 9C6.60938 7.67813 7.67812 6.60938 9 6.60938C10.3219 6.60938 11.3906 7.67813 11.3906 9C11.3906 10.3219 10.3219 11.3906 9 11.3906ZM9 8.10938C8.50313 8.10938 8.10938 8.50313 8.10938 9C8.10938 9.49688 8.50313 9.89063 9 9.89063C9.49688 9.89063 9.89063 9.49688 9.89063 9C9.89063 8.50313 9.49688 8.10938 9 8.10938Z"/>
                    </svg>
                  </button>
                  <button 
                    (click)="deleteAccount(account)"
                    class="hover:text-danger">
                    <svg class="fill-current" width="18" height="18" viewBox="0 0 18 18">
                      <path d="M13.7535 2.47502H11.5879V1.9969C11.5879 1.15315 10.9129 0.478149 10.0691 0.478149H7.90352C7.05977 0.478149 6.38477 1.15315 6.38477 1.9969V2.47502H4.21914C3.40352 2.47502 2.72852 3.15002 2.72852 3.96565V4.8094C2.72852 5.42815 3.09414 5.9344 3.62852 6.1594L4.07852 15.4688C4.13477 16.6219 5.09102 17.5219 6.24414 17.5219H11.7004C12.8535 17.5219 13.8098 16.6219 13.866 15.4688L14.3441 6.13127C14.8785 5.90627 15.2441 5.3719 15.2441 4.78127V3.93752C15.2441 3.15002 14.5691 2.47502 13.7535 2.47502ZM7.67852 1.9969C7.67852 1.85627 7.79102 1.74377 7.93164 1.74377H10.0973C10.2379 1.74377 10.3504 1.85627 10.3504 1.9969V2.47502H7.70664V1.9969H7.67852ZM4.02227 3.96565C4.02227 3.85315 4.10664 3.74065 4.24727 3.74065H13.7535C13.866 3.74065 13.9785 3.82502 13.9785 3.96565V4.8094C13.9785 4.9219 13.8941 5.0344 13.7535 5.0344H4.24727C4.13477 5.0344 4.02227 4.95002 4.02227 4.8094V3.96565ZM11.7285 16.2563H6.27227C5.79414 16.2563 5.40039 15.8906 5.37227 15.3844L4.95039 6.2719H13.0785L12.6566 15.3844C12.6004 15.8625 12.2066 16.2563 11.7285 16.2563Z"/>
                      <path d="M9.00039 9.11255C8.66289 9.11255 8.35352 9.3938 8.35352 9.75942V13.3313C8.35352 13.6688 8.63477 13.9782 9.00039 13.9782C9.33789 13.9782 9.64727 13.6969 9.64727 13.3313V9.75942C9.64727 9.3938 9.33789 9.11255 9.00039 9.11255Z"/>
                      <path d="M11.2502 9.67504C10.8846 9.64692 10.6033 9.90004 10.5752 10.2657L10.4064 12.7407C10.3783 13.0782 10.6314 13.3875 10.9971 13.4157C11.0252 13.4157 11.0252 13.4157 11.0533 13.4157C11.3908 13.4157 11.6721 13.1625 11.6721 12.825L11.8408 10.35C11.8408 9.98442 11.5877 9.70317 11.2502 9.67504Z"/>
                      <path d="M6.72245 9.67504C6.38495 9.70317 6.1037 10.0125 6.13182 10.35L6.3287 12.825C6.35683 13.1625 6.63808 13.4157 6.94745 13.4157C6.97558 13.4157 6.97558 13.4157 7.0037 13.4157C7.36933 13.3875 7.62245 13.0782 7.59433 12.7407L7.39745 10.2657C7.39745 9.90004 7.08808 9.64692 6.72245 9.67504Z"/>
                    </svg>
                  </button>
                </div>
              </td>
            </tr>
            <tr *ngIf="accounts().length === 0" class="border-b border-[#eee] dark:border-strokedark">
              <td colspan="7" class="py-10 text-center">
                <p class="text-meta-3 dark:text-gray-400">No accounts found</p>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Pagination -->
      <div *ngIf="!loading() && totalAccounts() > 0" class="flex items-center justify-between border-t border-stroke px-6 py-3 dark:border-strokedark">
        <div class="flex items-center">
          <span class="mr-2 text-sm text-meta-3 dark:text-gray-400">Show</span>
          <select
            [(ngModel)]="pageSizeValue"
            (change)="onPageSizeChange($event)"
            class="rounded border border-stroke bg-transparent py-1 px-2 text-sm outline-none focus:border-primary dark:border-strokedark dark:bg-form-input dark:focus:border-primary"
          >
            <option value="5">5</option>
            <option value="10">10</option>
            <option value="20">20</option>
            <option value="50">50</option>
          </select>
          <span class="ml-2 text-sm text-meta-3 dark:text-gray-400">
            Showing {{ (currentPage() - 1) * pageSize() + 1 }} to 
            {{ Math.min(currentPage() * pageSize(), totalAccounts()) }} of {{ totalAccounts() }} results
          </span>
        </div>
        
        <div class="flex items-center space-x-2">
          <button
            [disabled]="currentPage() <= 1"
            (click)="goToPage(currentPage() - 1)"
            class="rounded bg-gray px-3 py-1 text-sm font-medium text-gray-700 hover:bg-gray-4 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-meta-4 dark:text-white dark:hover:bg-meta-1"
          >
            Previous
          </button>
          
          <span class="text-sm text-meta-3 dark:text-gray-400">
            Page {{ currentPage() }} of {{ Math.ceil(totalAccounts() / pageSize()) }}
          </span>
          
          <button
            [disabled]="currentPage() >= Math.ceil(totalAccounts() / pageSize())"
            (click)="goToPage(currentPage() + 1)"
            class="rounded bg-gray px-3 py-1 text-sm font-medium text-gray-700 hover:bg-gray-4 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-meta-4 dark:text-white dark:hover:bg-meta-1"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .spacer {
      flex: 1 1 auto;
    }
    .table-container {
      overflow-x: auto;
    }
    .filters {
      border-bottom: 1px solid #e0e0e0;
      padding-bottom: 1rem;
    }
  `]
})
export class AccountsListComponent implements OnInit {
  private accountsApi = inject(AccountsApiService);

  accounts = signal<AwsAccount[]>([]);
  totalAccounts = signal(0);
  pageSize = signal(10);
  currentPage = signal(1);
  loading = signal(false);

  searchQuery = '';
  selectedRegion = '';
  selectedStatus: boolean | string = '';

  availableRegions = [
    'us-east-1', 'us-east-2', 'us-west-1', 'us-west-2',
    'eu-west-1', 'eu-west-2', 'eu-central-1',
    'ap-southeast-1', 'ap-southeast-2', 'ap-northeast-1'
  ];

  pageSizeValue = '10';
  Math = Math;
  
  private searchTimeout: any;

  ngOnInit() {
    this.loadAccounts();
  }

  private buildQueryParams(): AccountsQueryParams {
    return {
      page: this.currentPage(),
      pageSize: this.pageSize(),
      q: this.searchQuery || undefined,
      region: this.selectedRegion || undefined,
      is_active: typeof this.selectedStatus === 'boolean' ? this.selectedStatus : undefined
    };
  }

  loadAccounts() {
    this.loading.set(true);
    
    this.accountsApi.listAccounts(this.buildQueryParams()).subscribe({
      next: (response) => {
        this.accounts.set(response.data);
        this.totalAccounts.set(response.pagination.total);
        this.loading.set(false);
      },
      error: (error) => {
        console.error('Error loading accounts:', error);
        this.loading.set(false);
      }
    });
  }

  onSearchChange() {
    clearTimeout(this.searchTimeout);
    this.searchTimeout = setTimeout(() => {
      this.currentPage.set(1);
      this.loadAccounts();
    }, 300);
  }

  onFiltersChange() {
    this.currentPage.set(1);
    this.loadAccounts();
  }

  onPageSizeChange(event: Event) {
    const target = event.target as HTMLSelectElement;
    this.pageSize.set(parseInt(target.value));
    this.pageSizeValue = target.value;
    this.currentPage.set(1);
    this.loadAccounts();
  }

  goToPage(page: number) {
    if (page >= 1 && page <= Math.ceil(this.totalAccounts() / this.pageSize())) {
      this.currentPage.set(page);
      this.loadAccounts();
    }
  }

  trackByAccountId(index: number, account: AwsAccount): string {
    return account.account_id;
  }

  toggleAccountStatus(account: AwsAccount) {
    const action = account.is_active ? 
      this.accountsApi.deactivateAccount(account.account_id) : 
      this.accountsApi.activateAccount(account.account_id);

    action.subscribe({
      next: () => {
        this.loadAccounts();
      },
      error: (error) => {
        console.error('Error toggling account status:', error);
        // Revert toggle on error (would need more sophisticated state management)
      }
    });
  }

  deleteAccount(account: AwsAccount) {
    if (confirm(`Are you sure you want to delete account ${account.account_name}?`)) {
      this.accountsApi.delete(account.account_id).subscribe({
        next: () => {
          this.loadAccounts();
        },
        error: (error) => {
          console.error('Error deleting account:', error);
        }
      });
    }
  }
}