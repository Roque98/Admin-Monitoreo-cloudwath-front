import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="rounded-sm border border-stroke bg-white px-5 pt-6 pb-2.5 shadow-default dark:border-strokedark dark:bg-boxdark sm:px-7.5 xl:pb-1">
      <div class="mb-6">
        <h2 class="text-title-md2 font-bold text-black dark:text-white">
          Settings
        </h2>
      </div>
      
      <div class="grid grid-cols-1 gap-6 md:grid-cols-2">
        <!-- API Settings -->
        <div class="rounded-sm border border-stroke bg-white p-4 shadow-default dark:border-strokedark dark:bg-boxdark">
          <h3 class="mb-4 text-xl font-semibold text-black dark:text-white">API Configuration</h3>
          
          <div class="mb-4">
            <label class="mb-2.5 block text-black dark:text-white">API Base URL</label>
            <input
              type="text"
              value="http://localhost:3000/api"
              class="w-full rounded border-[1.5px] border-stroke bg-transparent py-3 px-5 font-medium outline-none transition focus:border-primary active:border-primary dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary"
              readonly
            />
          </div>
          
          <div class="mb-4">
            <label class="flex cursor-pointer select-none items-center">
              <div class="relative">
                <input type="checkbox" checked class="sr-only" />
                <div class="box block h-8 w-14 rounded-full bg-primary"></div>
                <div class="dot absolute left-1 top-1 h-6 w-6 rounded-full bg-white transition translate-x-6"></div>
              </div>
              <span class="ml-3 text-black dark:text-white">Use Mock API</span>
            </label>
          </div>
          
          <div class="mb-4">
            <label class="flex cursor-pointer select-none items-center">
              <div class="relative">
                <input type="checkbox" checked class="sr-only" />
                <div class="box block h-8 w-14 rounded-full bg-primary"></div>
                <div class="dot absolute left-1 top-1 h-6 w-6 rounded-full bg-white transition translate-x-6"></div>
              </div>
              <span class="ml-3 text-black dark:text-white">Use Auth Stub</span>
            </label>
          </div>
        </div>
        
        <!-- Theme Settings -->
        <div class="rounded-sm border border-stroke bg-white p-4 shadow-default dark:border-strokedark dark:bg-boxdark">
          <h3 class="mb-4 text-xl font-semibold text-black dark:text-white">Theme Settings</h3>
          
          <div class="mb-4">
            <label class="flex cursor-pointer select-none items-center">
              <div class="relative">
                <input type="checkbox" class="sr-only" />
                <div class="box block h-8 w-14 rounded-full bg-dark dark:bg-strokedark"></div>
                <div class="dot absolute left-1 top-1 h-6 w-6 rounded-full bg-white transition"></div>
              </div>
              <span class="ml-3 text-black dark:text-white">Dark Mode</span>
            </label>
          </div>
        </div>
      </div>
    </div>
  `
})
export class SettingsComponent {}