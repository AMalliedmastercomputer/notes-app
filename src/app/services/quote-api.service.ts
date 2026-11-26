import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { firstValueFrom, timeout } from 'rxjs';

import type { QuotesResponse } from '../models/quote';

@Injectable({
  providedIn: 'root',
})
export class QuoteApiService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'https://dummyjson.com/quotes';

  async getQuotes(limit: number, skip: number): Promise<QuotesResponse> {
    // firstValueFrom spustí požadavek a umožní počkat na odpověď pomocí await.
    return firstValueFrom(
      
      this.http
        .get<QuotesResponse>(this.apiUrl, {
          
          params: { limit, skip },
        })
        .pipe(timeout(10000)), // Po 10 sekundách bez odpovědi vyvolá chybu.
    );
  }
}
