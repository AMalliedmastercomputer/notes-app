import type { ComponentFixture } from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { NoteService } from '../services/note.service';
import { QuoteApiService } from '../services/quote-api.service';

import { Tab3Page } from './tab3.page';

describe('Tab3Page', () => {
  let component: Tab3Page;
  let fixture: ComponentFixture<Tab3Page>;

  const getQuotesMock = vi.fn();
  const addMock = vi.fn();
  const initializeMock = vi.fn();
  const notesMock = vi.fn(() => []);

  beforeEach(async () => {
    getQuotesMock.mockReset();
    addMock.mockReset();
    initializeMock.mockReset();
    getQuotesMock.mockResolvedValue({ quotes: [], total: 0, skip: 0, limit: 10 });
    addMock.mockResolvedValue(undefined);
    initializeMock.mockResolvedValue(undefined);

    TestBed.configureTestingModule({
      providers: [
        { provide: QuoteApiService, useValue: { getQuotes: getQuotesMock } },
        {
          provide: NoteService,
          useValue: {
            add: addMock,
            initialize: initializeMock,
            notes: notesMock,
          },
        },
      ],
    });

    fixture = TestBed.createComponent(Tab3Page);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
