import type { ComponentFixture } from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import type { SavedNote } from '../models/saved-note';
import { NoteService } from '../services/note.service';

import { Tab1Page } from './tab1.page';

describe('Tab1Page', () => {
  let component: Tab1Page;
  let fixture: ComponentFixture<Tab1Page>;

  const addMock = vi.fn();

  beforeEach(() => {
    addMock.mockReset();
    addMock.mockResolvedValue(undefined);

    TestBed.configureTestingModule({
      providers: [{ provide: NoteService, useValue: { add: addMock } }],
    });

    fixture = TestBed.createComponent(Tab1Page);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should pass the saved note to the service', async () => {
    const note: SavedNote = {
      id: 'first',
      title: 'První',
      text: 'První text',
      important: true,
      createdAt: '2026-09-17T08:00:00.000Z',
    };

    await component.onSaved(note);

    expect(addMock).toHaveBeenCalledTimes(1);
    expect(addMock).toHaveBeenCalledWith(note);
  });
});
