import { Component, inject } from '@angular/core';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular';

import { NoteComponent } from '../components/note/note.component';
import type { SavedNote } from '../models/saved-note';
import { NoteService } from '../services/note.service';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  imports: [NoteComponent, IonContent, IonHeader, IonTitle, IonToolbar],
})
export class Tab1Page {
  private readonly noteService = inject(NoteService);

  async onSaved(note: SavedNote): Promise<void> {
    await this.noteService.add(note);
  }
}
