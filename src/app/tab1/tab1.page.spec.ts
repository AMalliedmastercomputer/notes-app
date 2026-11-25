import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { Tab1Page } from './tab1.page';

describe('Tab1Page', () => {
  let component: Tab1Page;
  let fixture: ComponentFixture<Tab1Page>;

  beforeEach(() => {
    fixture = TestBed.createComponent(Tab1Page);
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
});
