import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { API_URL } from './api-url';
import { ItemStore } from './item-store';

describe('ItemStore', () => {
  let service: ItemStore;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: API_URL, useValue: 'http://localhost:8000' },
      ],
    });
    service = TestBed.inject(ItemStore);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    http.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should load items', () => {
    service.load();
    http.expectOne('http://localhost:8000/items').flush([{ id: 1, name: 'Milk' }]);

    expect(service.items()).toEqual([{ id: 1, name: 'Milk' }]);
    expect(service.loading()).toBe(false);
  });

  it('should get an item by id', () => {
    service.getItem(1);
    http.expectOne('http://localhost:8000/items/1').flush({ id: 1, name: 'Milk' });

    expect(service.selectedItem()).toEqual({ id: 1, name: 'Milk' });
  });
});
