import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { API_URL } from './api-url';
import { ItemApi } from './item-api';

describe('ItemApi', () => {
  let service: ItemApi;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: API_URL, useValue: 'http://localhost:8000' },
      ],
    });
    service = TestBed.inject(ItemApi);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    http.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should list items', () => {
    service.list().subscribe((items) => {
      expect(items).toEqual([{ id: 1, name: 'Milk' }]);
    });

    http.expectOne('http://localhost:8000/items').flush([{ id: 1, name: 'Milk' }]);
  });

  it('should get an item by id', () => {
    service.get(1).subscribe((item) => {
      expect(item).toEqual({ id: 1, name: 'Milk' });
    });

    http.expectOne('http://localhost:8000/items/1').flush({ id: 1, name: 'Milk' });
  });
});
