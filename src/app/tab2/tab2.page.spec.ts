import type { ComponentFixture } from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { NoteService } from '../services/note.service';

import { Tab2Page } from './tab2.page';

describe('Tab2Page', () => {
  let component: Tab2Page;
  let fixture: ComponentFixture<Tab2Page>;

  const initializeMock = vi.fn();
  const removeMock = vi.fn();
  const clearMock = vi.fn();
  const notesMock = vi.fn(() => []);
  const initializedMock = vi.fn(() => true);

  beforeEach(() => {
    initializeMock.mockReset();
    removeMock.mockReset();
    clearMock.mockReset();
    initializeMock.mockResolvedValue(undefined);
    removeMock.mockResolvedValue(undefined);
    clearMock.mockResolvedValue(undefined);

    TestBed.configureTestingModule({
      providers: [
        {
          provide: NoteService,
          useValue: {
            initialize: initializeMock,
            remove: removeMock,
            clear: clearMock,
            notes: notesMock,
            initialized: initializedMock,
          },
        },
      ],
    });

    fixture = TestBed.createComponent(Tab2Page);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize the note service', () => {
    expect(initializeMock).toHaveBeenCalledTimes(1);
  });

  it('should pass the note id to the service when removing', async () => {
    await component.remove('first');

    expect(removeMock).toHaveBeenCalledTimes(1);
    expect(removeMock).toHaveBeenCalledWith('first');
  });

  it('should clear notes through the service', async () => {
    await component.clear();

    expect(clearMock).toHaveBeenCalledTimes(1);
  });
});
