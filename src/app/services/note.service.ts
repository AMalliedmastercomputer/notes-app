import { Injectable, signal } from '@angular/core';
import { Preferences } from '@capacitor/preferences';
import { SavedNote } from '../models/saved-note';

@Injectable({
  providedIn: 'root',
})
export class NoteService {
  private readonly storageKey = 'saved-notes';
  private readonly notesState = signal<SavedNote[]>([]);
  private readonly initializedState = signal(false);
  private initializationPromise: Promise<void> | null = null;

  readonly notes = this.notesState.asReadonly();
  readonly initialized = this.initializedState.asReadonly();

  initialize(): Promise<void> {
    this.initializationPromise ??= this.load();
    return this.initializationPromise;
  }

  async add(note: SavedNote): Promise<void> {
    await this.initialize();
    this.notesState.update((notes) => [note, ...notes]);
    await this.persist();
  }

  async remove(id: string): Promise<void> {
    await this.initialize();
    this.notesState.update((notes) =>
      notes.filter((note) => note.id !== id),
    );
    await this.persist();
  }

  async clear(): Promise<void> {
    await this.initialize();
    this.notesState.set([]);
    await Preferences.remove({ key: this.storageKey });
  }

  private async load(): Promise<void> {
    try {
      const { value } = await Preferences.get({ key: this.storageKey });

      if (value === null) {
        this.notesState.set([]);
        return;
      }

      const parsed: unknown = JSON.parse(value);

      if (!Array.isArray(parsed)) {
        throw new Error('Uložené poznámky nemají očekávaný formát pole.');
      }

      this.notesState.set(parsed as SavedNote[]);
    } catch (error) {
      console.error('Poznámky se nepodařilo načíst.', error);
      this.notesState.set([]);
    } finally {
      this.initializedState.set(true);
    }
  }

  private async persist(): Promise<void> {
    await Preferences.set({
      key: this.storageKey,
      value: JSON.stringify(this.notesState()),
    });
  }
}