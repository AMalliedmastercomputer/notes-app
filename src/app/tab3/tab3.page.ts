import { Component, computed, inject, signal } from '@angular/core';
import {
  IonButton,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonContent,
  IonHeader,
  IonSelect,
  IonSelectOption,
  IonSpinner,
  IonTitle,
  IonToolbar,
} from '@ionic/angular';

import type { Quote } from '../models/quote';
import { quoteNoteContent, quoteToNote } from '../models/quote-note';
import { NoteService } from '../services/note.service';
import { QuoteApiService } from '../services/quote-api.service';

@Component({
  selector: 'app-tab3',
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss'],
  imports: [
    IonButton,
    IonCard,
    IonCardContent,
    IonCardHeader,
    IonCardTitle,
    IonContent,
    IonHeader,
    IonSelect,
    IonSelectOption,
    IonSpinner,
    IonTitle,
    IonToolbar,
  ],
})
export class Tab3Page {
  private readonly quoteApi = inject(QuoteApiService);
  private readonly noteService = inject(NoteService);

  private readonly pageSize = 10;
  private skip = 0;

  readonly quotes = signal<Quote[]>([]);
  readonly selectedId = signal<number | null>(null);
  readonly loading = signal(false);
  readonly errorMessage = signal('');

  readonly selectedQuote = computed(() => this.quotes().find((quote) => quote.id === this.selectedId()));

  readonly alreadySaved = computed(() => {
    const quote = this.selectedQuote();
    if (!quote) {
      return false;
    }

    const content = quoteNoteContent(quote);
    return this.noteService.notes().some((note) => note.title === content.title && note.text === content.text);
  });

  async ionViewWillEnter(): Promise<void> {
    await this.noteService.initialize();

    if (this.quotes().length === 0) {
      await this.loadQuotes();
    }
  }

  preview(quote: Quote): string {
    const maxLength = 60;
    return quote.quote.length > maxLength ? `${quote.quote.slice(0, maxLength - 1)}…` : quote.quote;
  }

  async loadQuotes(): Promise<void> {
    // Pokud už požadavek běží, další nespouštíme.
    if (this.loading()) {
      return;
    }

    this.loading.set(true);
    this.errorMessage.set('');
    this.quotes.set([]);
    this.selectedId.set(null);

    try {
      const response = await this.quoteApi.getQuotes(this.pageSize, this.skip);
      this.quotes.set(response.quotes);

      const firstQuote = response.quotes[0];
      if (firstQuote) {
        this.selectedId.set(firstQuote.id);
      }

      const nextSkip = this.skip + this.pageSize;
      this.skip = nextSkip < response.total ? nextSkip : 0;
    } catch (error) {
      console.error('Citáty se nepodařilo načíst.', error);

      this.errorMessage.set('Citáty se nepodařilo načíst. Zkuste to znovu.');
    } finally {
      this.loading.set(false);
    }
  }

  async saveAsNote(quote: Quote): Promise<void> {
    if (this.alreadySaved()) {
      return;
    }

    await this.noteService.add(quoteToNote(quote));
  }
}
