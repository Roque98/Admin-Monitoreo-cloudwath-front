import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of, throwError } from 'rxjs';
import { delay, map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class MockCrudService<T extends { [key: string]: any }> {
  private dataSubject = new BehaviorSubject<T[]>([]);
  private nextId = 1000;

  constructor(private idField: string = 'id') {}

  setData(data: T[]): void {
    this.dataSubject.next(data);
    this.updateNextId(data);
  }

  private updateNextId(data: T[]): void {
    const maxId = Math.max(...data.map(item => parseInt(item[this.idField]) || 0));
    this.nextId = Math.max(1000, maxId + 1);
  }

  list(
    page: number = 1, 
    pageSize: number = 10, 
    filters: Record<string, any> = {}
  ): Observable<{
    data: T[];
    pagination: {
      page: number;
      pageSize: number;
      total: number;
      totalPages: number;
    };
    success: boolean;
  }> {
    return this.dataSubject.pipe(
      map(data => {
        let filteredData = data;

        // Apply filters
        Object.entries(filters).forEach(([key, value]) => {
          if (value !== undefined && value !== null && value !== '') {
            if (key === 'q') {
              // Search query
              filteredData = filteredData.filter(item =>
                Object.values(item).some(val =>
                  typeof val === 'string' && val.toLowerCase().includes(value.toLowerCase())
                )
              );
            } else if (typeof value === 'boolean') {
              filteredData = filteredData.filter(item => item[key] === value);
            } else {
              filteredData = filteredData.filter(item => item[key] === value);
            }
          }
        });

        // Apply pagination
        const startIndex = (page - 1) * pageSize;
        const endIndex = startIndex + pageSize;
        const paginatedData = filteredData.slice(startIndex, endIndex);

        return {
          data: paginatedData,
          pagination: {
            page,
            pageSize,
            total: filteredData.length,
            totalPages: Math.ceil(filteredData.length / pageSize)
          },
          success: true
        };
      }),
      delay(300) // Simulate network delay
    );
  }

  getById(id: string | number): Observable<{ data: T; success: boolean }> {
    return this.dataSubject.pipe(
      map(data => {
        const item = data.find(item => item[this.idField] == id);
        if (!item) {
          throw new Error('Item not found');
        }
        return { data: item, success: true };
      }),
      delay(200)
    );
  }

  create(item: Partial<T>): Observable<{ data: T; success: boolean; message: string }> {
    return this.dataSubject.pipe(
      map(data => {
        const newItem = {
          ...item,
          [this.idField]: this.nextId++,
          created_date: new Date().toISOString(),
          updated_date: new Date().toISOString()
        } as T;

        const updatedData = [...data, newItem];
        this.dataSubject.next(updatedData);

        return {
          data: newItem,
          success: true,
          message: 'Item created successfully'
        };
      }),
      delay(400)
    );
  }

  update(id: string | number, updates: Partial<T>): Observable<{ data: T; success: boolean; message: string }> {
    return this.dataSubject.pipe(
      map(data => {
        const index = data.findIndex(item => item[this.idField] == id);
        if (index === -1) {
          throw new Error('Item not found');
        }

        const updatedItem = {
          ...data[index],
          ...updates,
          updated_date: new Date().toISOString()
        };

        const updatedData = [...data];
        updatedData[index] = updatedItem;
        this.dataSubject.next(updatedData);

        return {
          data: updatedItem,
          success: true,
          message: 'Item updated successfully'
        };
      }),
      delay(400)
    );
  }

  delete(id: string | number): Observable<{ success: boolean; message: string }> {
    return this.dataSubject.pipe(
      map(data => {
        const filteredData = data.filter(item => item[this.idField] != id);
        if (filteredData.length === data.length) {
          throw new Error('Item not found');
        }

        this.dataSubject.next(filteredData);

        return {
          success: true,
          message: 'Item deleted successfully'
        };
      }),
      delay(400)
    );
  }

  count(): Observable<number> {
    return this.dataSubject.pipe(
      map(data => data.length)
    );
  }
}