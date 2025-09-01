import { Component, OnInit, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { AccountsApiService } from '../../core/api/accounts-api.service';
import { MetricAlertsApiService } from '../../core/api/metric-alerts-api.service';
import { NamespacesApiService } from '../../core/api/namespaces-api.service';
import { MetricsApiService } from '../../core/api/metrics-api.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6 xl:grid-cols-4 2xl:gap-7.5">
      <!-- Active Accounts Card -->
      <div class="rounded-sm border border-stroke bg-white py-6 px-7.5 shadow-default dark:border-strokedark dark:bg-gray-800">
        <div class="flex h-11.5 w-11.5 items-center justify-center rounded-full bg-meta-2 dark:bg-meta-4">
          <svg class="fill-primary dark:fill-white" width="22" height="16" viewBox="0 0 22 16">
            <path d="M11 0C6.85 0 3.1 2.84 1.18 7c-.03.09-.03.19 0 .28C3.1 11.16 6.85 14 11 14s7.9-2.84 9.82-6.72c.03-.09.03-.19 0-.28C18.9 2.84 15.15 0 11 0zm0 12c-3.31 0-6-2.69-6-6s2.69-6 6-6 6 2.69 6 6-2.69 6-6 6zm0-10c-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4-1.79-4-4-4z"/>
          </svg>
        </div>
        <div class="mt-4 flex items-end justify-between">
          <div>
            <h4 class="text-title-md font-bold text-black dark:text-white">
              {{ activeAccounts() }}
            </h4>
            <span class="text-sm font-medium dark:text-gray-300">Active Accounts</span>
          </div>
        </div>
      </div>

      <!-- Monitored Namespaces Card -->
      <div class="rounded-sm border border-stroke bg-white py-6 px-7.5 shadow-default dark:border-strokedark dark:bg-gray-800">
        <div class="flex h-11.5 w-11.5 items-center justify-center rounded-full bg-meta-2 dark:bg-meta-4">
          <svg class="fill-primary dark:fill-white" width="20" height="22" viewBox="0 0 20 22">
            <path d="M11.7531 16.4312C10.3781 16.4312 9.27808 17.5312 9.27808 18.9062C9.27808 20.2812 10.3781 21.3812 11.7531 21.3812C13.1281 21.3812 14.2281 20.2812 14.2281 18.9062C14.2281 17.5656 13.1281 16.4312 11.7531 16.4312Z"/>
            <path d="M5.22183 16.4312C3.84683 16.4312 2.74683 17.5312 2.74683 18.9062C2.74683 20.2812 3.84683 21.3812 5.22183 21.3812C6.59683 21.3812 7.69683 20.2812 7.69683 18.9062C7.69683 17.5656 6.59683 16.4312 5.22183 16.4312Z"/>
            <path d="M19.0062 0.618744H17.15C16.325 0.618744 15.6031 1.23749 15.5 2.06249L14.95 6.01562H1.37185C1.0281 6.01562 0.684353 6.18749 0.443728 6.46249C0.237478 6.73749 0.134353 7.11562 0.237478 7.45937L2.36873 13.9562C2.50623 14.4375 2.9531 14.7812 3.46873 14.7812H12.9562C13.4375 14.7812 13.8844 14.4375 14.0219 13.9562L16.1531 7.45937C16.2562 7.11562 16.1531 6.73749 15.9469 6.46249C15.7062 6.18749 15.3625 6.01562 15.0187 6.01562H16.2219L16.7031 2.26874C16.7031 2.19374 16.7719 2.15312 16.8469 2.15312H19.0062C19.3844 2.15312 19.7281 1.80937 19.7281 1.43124C19.7281 1.01562 19.3844 0.618744 19.0062 0.618744Z"/>
          </svg>
        </div>
        <div class="mt-4 flex items-end justify-between">
          <div>
            <h4 class="text-title-md font-bold text-black dark:text-white">
              {{ monitoredNamespaces() }}
            </h4>
            <span class="text-sm font-medium dark:text-gray-300">Monitored Namespaces</span>
          </div>
        </div>
      </div>

      <!-- Active Metrics Card -->
      <div class="rounded-sm border border-stroke bg-white py-6 px-7.5 shadow-default dark:border-strokedark dark:bg-gray-800">
        <div class="flex h-11.5 w-11.5 items-center justify-center rounded-full bg-meta-2 dark:bg-meta-4">
          <svg class="fill-primary dark:fill-white" width="22" height="22" viewBox="0 0 22 22">
            <path d="M21.1063 18.0469L19.3875 3.23126C19.2157 1.71876 17.9438 0.584381 16.3969 0.584381H5.56878C4.05628 0.584381 2.78441 1.71876 2.57816 3.23126L0.859406 18.0469C0.756281 18.9063 1.03128 19.7313 1.61566 20.3844C2.20003 21.0375 2.99691 21.3813 3.85628 21.3813H18.1438C19.0031 21.3813 19.8 21.0375 20.3844 20.3844C20.9688 19.7313 21.2438 18.9063 21.1063 18.0469Z"/>
          </svg>
        </div>
        <div class="mt-4 flex items-end justify-between">
          <div>
            <h4 class="text-title-md font-bold text-black dark:text-white">
              {{ activeMetrics() }}
            </h4>
            <span class="text-sm font-medium dark:text-gray-300">Active Metrics</span>
          </div>
        </div>
      </div>

      <!-- Alert Status Card -->
      <div class="rounded-sm border border-stroke bg-white py-6 px-7.5 shadow-default dark:border-strokedark dark:bg-gray-800">
        <div class="flex h-11.5 w-11.5 items-center justify-center rounded-full bg-meta-2 dark:bg-meta-4">
          <svg class="fill-primary dark:fill-white" width="18" height="18" viewBox="0 0 18 18">
            <path d="M9.0002 0.900024C4.50045 0.900024 0.900391 4.50009 0.900391 9.00021C0.900391 13.5003 4.50045 17.1004 9.0002 17.1004C13.5 17.1004 17.1001 13.5003 17.1001 9.00021C17.1001 4.50009 13.5 0.900024 9.0002 0.900024ZM10.1252 13.5002H7.87524V11.2502H10.1252V13.5002ZM10.1252 9.00021H7.87524V4.50009H10.1252V9.00021Z"/>
          </svg>
        </div>
        <div class="mt-4 flex items-end justify-between">
          <div>
            <h4 class="text-title-md font-bold text-black dark:text-white">
              {{ activeAlerts() }}
            </h4>
            <span class="text-sm font-medium dark:text-gray-300">Active Alerts</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Recent Alerts Section -->
    <div class="mt-4 grid grid-cols-12 gap-4 md:mt-6 md:gap-6 2xl:mt-7.5 2xl:gap-7.5">
      <div class="col-span-12 xl:col-span-8">
        <div class="rounded-sm border border-stroke bg-white px-5 pt-6 pb-2.5 shadow-default dark:border-strokedark dark:bg-gray-800 sm:px-7.5 xl:pb-1">
          <div class="mb-6 flex justify-between">
            <div>
              <h4 class="text-xl font-semibold text-black dark:text-white">
                Recent Alerts
              </h4>
            </div>
            <div>
              <button 
                routerLink="/alerts"
                class="inline-flex items-center justify-center rounded-md bg-primary py-2 px-4 text-center font-medium text-white hover:bg-blue-700 dark:hover:bg-blue-700">
                View All
              </button>
            </div>
          </div>

          <div class="max-w-full overflow-x-auto" *ngIf="!loadingAlerts(); else loadingTemplate">
            <table class="w-full table-auto" *ngIf="recentAlerts().length > 0; else noAlertsTemplate">
              <thead>
                <tr class="bg-gray-2 text-left dark:bg-meta-4">
                  <th class="min-w-[220px] py-4 px-4 font-medium text-black dark:text-white">
                    Alert Name
                  </th>
                  <th class="min-w-[150px] py-4 px-4 font-medium text-black dark:text-white">
                    State
                  </th>
                  <th class="min-w-[120px] py-4 px-4 font-medium text-black dark:text-white">
                    Updated
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr *ngFor="let alert of recentAlerts()" class="border-b border-[#eee] dark:border-strokedark">
                  <td class="py-5 px-4">
                    <h5 class="font-medium text-black dark:text-white">
                      {{ alert.alert_name }}
                    </h5>
                    <p class="text-sm text-meta-3 dark:text-gray-400">{{ alert.alert_description }}</p>
                  </td>
                  <td class="py-5 px-4">
                    <span 
                      class="inline-flex rounded-full bg-opacity-10 py-1 px-3 text-sm font-medium"
                      [ngClass]="{
                        'bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-200': alert.alert_state === 'OK',
                        'bg-red-100 text-red-800 dark:bg-red-800 dark:text-red-200': alert.alert_state === 'ALARM',
                        'bg-yellow-100 text-yellow-800 dark:bg-yellow-800 dark:text-yellow-200': alert.alert_state === 'INSUFFICIENT_DATA'
                      }">
                      {{ alert.alert_state }}
                    </span>
                  </td>
                  <td class="py-5 px-4">
                    <p class="text-black dark:text-white">
                      {{ alert.state_updated_timestamp | date:'short' }}
                    </p>
                  </td>
                </tr>
              </tbody>
            </table>

            <ng-template #noAlertsTemplate>
              <div class="py-10 text-center">
                <p class="text-meta-3 dark:text-gray-400">No recent alerts</p>
              </div>
            </ng-template>
          </div>

          <ng-template #loadingTemplate>
            <div class="flex justify-center py-10">
              <div class="h-16 w-16 animate-spin rounded-full border-4 border-solid border-primary border-t-transparent"></div>
            </div>
          </ng-template>
        </div>
      </div>

      <!-- Quick Stats -->
      <div class="col-span-12 xl:col-span-4">
        <div class="rounded-sm border border-stroke bg-white p-7.5 shadow-default dark:border-strokedark dark:bg-gray-800">
          <div class="mb-4 flex items-center justify-between">
            <div>
              <h4 class="text-xl font-semibold text-black dark:text-white">
                System Status
              </h4>
            </div>
          </div>

          <div>
            <div class="mb-4 flex items-center justify-between">
              <div class="flex items-center">
                <span class="mr-2 block h-3 w-3 rounded-full bg-primary"></span>
                <p class="font-semibold text-primary dark:text-blue-400">API Status</p>
              </div>
              <span class="inline-flex rounded-full bg-green-100 py-1 px-3 text-sm font-medium text-green-800 dark:bg-green-800 dark:text-green-200">
                Operational
              </span>
            </div>

            <div class="mb-4 flex items-center justify-between">
              <div class="flex items-center">
                <span class="mr-2 block h-3 w-3 rounded-full bg-secondary"></span>
                <p class="font-semibold text-secondary dark:text-purple-400">Mock Data</p>
              </div>
              <span class="inline-flex rounded-full bg-yellow-100 py-1 px-3 text-sm font-medium text-yellow-800 dark:bg-yellow-800 dark:text-yellow-200">
                Active
              </span>
            </div>

            <div class="mb-4 flex items-center justify-between">
              <div class="flex items-center">
                <span class="mr-2 block h-3 w-3 rounded-full bg-success"></span>
                <p class="font-semibold text-success dark:text-green-400">Data Collection</p>
              </div>
              <span class="inline-flex rounded-full bg-green-100 py-1 px-3 text-sm font-medium text-green-800 dark:bg-green-800 dark:text-green-200">
                Running
              </span>
            </div>
          </div>
        </div>

        <!-- Quick Actions -->
        <div class="mt-6 rounded-sm border border-stroke bg-white p-7.5 shadow-default dark:border-strokedark dark:bg-gray-800">
          <h4 class="mb-6 text-xl font-semibold text-black dark:text-white">
            Quick Actions
          </h4>
          
          <div class="grid grid-cols-1 gap-3">
            <button 
              routerLink="/accounts/create"
              class="flex items-center justify-center rounded bg-blue-600 p-3 font-medium text-white hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-700">
              Add AWS Account
            </button>
            
            <button 
              routerLink="/metrics"
              class="flex items-center justify-center rounded bg-purple-600 p-3 font-medium text-white dark:bg-purple-600 dark:hover:bg-purple-700 hover:bg-purple-700">
              View Metrics
            </button>
            
            <button 
              routerLink="/alerts"
              class="flex items-center justify-center rounded bg-green-600 p-3 font-medium text-white dark:bg-green-600 dark:hover:bg-green-700 hover:bg-green-700">
              Check Alerts
            </button>
          </div>
        </div>
      </div>
    </div>
  `
})
export class DashboardComponent implements OnInit {
  private accountsApi = inject(AccountsApiService);
  private alertsApi = inject(MetricAlertsApiService);
  private namespacesApi = inject(NamespacesApiService);
  private metricsApi = inject(MetricsApiService);

  // KPI Signals
  activeAccounts = signal(0);
  monitoredNamespaces = signal(0);
  activeMetrics = signal(0);
  activeAlerts = signal(0);

  // Recent alerts
  recentAlerts = signal<any[]>([]);
  loadingAlerts = signal(false);

  ngOnInit() {
    this.loadKPIs();
    this.loadRecentAlerts();
  }

  private loadKPIs() {
    // Load active accounts count
    this.accountsApi.listAccounts({ is_active: true, pageSize: 1 }).subscribe({
      next: (response) => {
        this.activeAccounts.set(response.pagination.total);
      },
      error: (error) => console.error('Error loading accounts KPI:', error)
    });

    // Load monitored namespaces count
    this.namespacesApi.listNamespaces({ pageSize: 1 }).subscribe({
      next: (response) => {
        this.monitoredNamespaces.set(response.pagination.total);
      },
      error: (error) => console.error('Error loading namespaces KPI:', error)
    });

    // Load active metrics count
    this.metricsApi.listMetrics({ is_active: true, pageSize: 1 }).subscribe({
      next: (response) => {
        this.activeMetrics.set(response.pagination.total);
      },
      error: (error) => console.error('Error loading metrics KPI:', error)
    });

    // Load active alerts count (ALARM state)
    this.alertsApi.listAlerts({ state: 'ALARM', pageSize: 1 }).subscribe({
      next: (response) => {
        this.activeAlerts.set(response.pagination.total);
      },
      error: (error) => console.error('Error loading alerts KPI:', error)
    });
  }

  private loadRecentAlerts() {
    this.loadingAlerts.set(true);
    
    this.alertsApi.listAlerts({ pageSize: 5 }).subscribe({
      next: (response) => {
        this.recentAlerts.set(response.data);
        this.loadingAlerts.set(false);
      },
      error: (error) => {
        console.error('Error loading recent alerts:', error);
        this.loadingAlerts.set(false);
      }
    });
  }
}