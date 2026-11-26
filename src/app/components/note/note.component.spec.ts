import type { ComponentFixture } from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';

import type { SavedNote } from '../../models/saved-note';

import { NoteComponent } from './note.component';

describe('NoteComponent', () => {
  let component: NoteComponent;
  let fixture: ComponentFixture<NoteComponent>;

  beforeEach(() => {
    fixture = TestBed.createComponent(NoteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should start with an empty note', () => {
    expect(component.noteTitle).toBe('');
    expect(component.noteText).toBe('');
    expect(component.important).toBe(false);
  });

  it('should clear the whole note', () => {
    component.noteTitle = 'Nákup';
    component.noteText = 'Mléko, chleba';
    component.important = true;

    component.clear();

    expect(component.noteTitle).toBe('');
    expect(component.noteText).toBe('');
    expect(component.important).toBe(false);
  });

  it('should show the character count in the template', () => {
    component.noteText = 'Ahoj';
    fixture.detectChanges();

    const counter = fixture.nativeElement.querySelector('.char-count') as HTMLElement;

    expect(counter.textContent?.trim()).toBe('4 / 200');
  });

  it('should not save without a title', () => {
    const emitted: SavedNote[] = [];
    component.saved.subscribe((note) => emitted.push(note));
    component.noteTitle = '   ';
    component.noteText = 'Text bez názvu';

    component.save();

    expect(emitted).toEqual([]);
  });

  it('should emit a saved note and reset its state', () => {
    const emitted: SavedNote[] = [];
    component.saved.subscribe((note) => emitted.push(note));
    component.noteTitle = ' Nákup ';
    component.noteText = ' Mléko, chleba ';
    component.important = true;

    component.save();

    expect(emitted).toHaveLength(1);
    expect(emitted[0]).toMatchObject({
      title: 'Nákup',
      text: 'Mléko, chleba',
      important: true,
    });
    expect(emitted[0].id).toEqual(expect.any(String));
    expect(component.noteTitle).toBe('');
    expect(component.noteText).toBe('');
    expect(component.important).toBe(false);
  });
});
