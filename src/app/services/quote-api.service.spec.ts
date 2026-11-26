import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import type { QuotesResponse } from '../models/quote';

import { QuoteApiService } from './quote-api.service';

describe('QuoteApiService', () => {
  let service: QuoteApiService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });

    service = TestBed.inject(QuoteApiService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should request a page of quotes with limit and skip', async () => {
    const response: QuotesResponse = {
      quotes: [{ id: 11, quote: 'Test quote', author: 'Test Author' }],
      total: 100,
      skip: 10,
      limit: 1,
    };

    const result = service.getQuotes(1, 10);

    const request = httpMock.expectOne((req) => req.url === 'https://dummyjson.com/quotes');
    expect(request.request.method).toBe('GET');
    expect(request.request.params.get('limit')).toBe('1');
    expect(request.request.params.get('skip')).toBe('10');

    request.flush(response);

    await expect(result).resolves.toEqual(response);
  });
});
