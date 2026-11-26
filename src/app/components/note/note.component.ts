import { Component, input, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  IonButton,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonInput,
  IonTextarea,
  IonToggle,
} from '@ionic/angular';

import type { SavedNote } from '../../models/saved-note';
import { NOTE_TEXT_MAX_LENGTH } from '../../models/saved-note';

@Component({
  selector: 'app-note',
  templateUrl: './note.component.html',
  styleUrls: ['./note.component.scss'],
  imports: [
    FormsModule,
    IonButton,
    IonCard,
    IonCardContent,
    IonCardHeader,
    IonCardTitle,
    IonInput,
    IonTextarea,
    IonToggle,
  ],
})
export class NoteComponent {
  readonly heading = input('Nová poznámka');
  readonly saved = output<SavedNote>();

  readonly maxLength = NOTE_TEXT_MAX_LENGTH;

  noteTitle = '';
  noteText = '';
  important = false;

  clear(): void {
    this.noteTitle = '';
    this.noteText = '';
    this.important = false;
  }

  save(): void {
    const title = this.noteTitle.trim();

    if (!title) {
      return;
    }

    this.saved.emit({
      id: crypto.randomUUID(),
      title,
      text: this.noteText.trim(),
      important: this.important,
      createdAt: new Date().toISOString(),
    });

    this.clear();
  }
}
