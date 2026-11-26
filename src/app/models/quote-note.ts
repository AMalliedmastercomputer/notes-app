import type { Quote } from './quote';
import type { SavedNote } from './saved-note';
import { NOTE_TEXT_MAX_LENGTH } from './saved-note';

// Názov a text poznámky vytvorené z citátu. Text respektuje limit formuláře.
export function quoteNoteContent(quote: Quote): Pick<SavedNote, 'title' | 'text'> {
  return {
    title: quote.author,
    text: quote.quote.slice(0, NOTE_TEXT_MAX_LENGTH),
  };
}

// Kompletní poznámka připravená k uložení pomocí NoteService.
export function quoteToNote(quote: Quote): SavedNote {
  return {
    id: crypto.randomUUID(),
    ...quoteNoteContent(quote),
    important: false,
    createdAt: new Date().toISOString(),
  };
}
