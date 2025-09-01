import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-programmatic-users-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="rounded-sm border border-stroke bg-white px-5 pt-6 pb-2.5 shadow-default dark:border-strokedark dark:bg-gray-800E sm:px-7.5 xl:pb-1">
      <div class="mb-6">
        <h2 class="text-title-md2 font-bold text-black dark:text-white">
          Programmatic Users
        </h2>
        <p class="text-meta-3 dark:text-gray-400">This component will be implemented in the next phase</p>
      </div>
    </div>
  `
})
export class ProgrammaticUsersListComponent {}