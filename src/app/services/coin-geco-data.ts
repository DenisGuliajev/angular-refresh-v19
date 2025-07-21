import {inject, Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {LiveDataRecordInterface} from '../dictinary/live-data-record=interface';
import {TimeStampPriceInterface} from '../dictinary/time-stamp-price-interface';

@Injectable({
  providedIn: 'root'
})
export class CoinGecoData {

  private apiUpl = 'https://api.coingecko.com/api/v3/';
  private httpClient: HttpClient;

  private marketDataUrl = (currency = 'usd') => this.apiUpl + 'coins/markets?vs_currency=' + currency

  private apiHistoryUrl(coinId: string, currency = 'usd', durationDays = 30): string {
    return this.apiUpl + 'coins/' + coinId + '/market_chart?vs_currency=' + currency + '&days=' + durationDays
  }

  public coinHistoricalDateRangeData$ = (coinId: string, currency = 'usd', durationDays = 30): Observable<TimeStampPriceInterface[]> => {
    return this.httpClient.get<TimeStampPriceInterface[]>(this.apiHistoryUrl(coinId, currency, durationDays));
  }


  public get coinsGeneralData$(): Observable<LiveDataRecordInterface[]> {
    return this.httpClient.get<LiveDataRecordInterface[]>(this.marketDataUrl());
  }

  public coinsHistoryData$: Observable<[TimeStampPriceInterface]> = new Observable<[TimeStampPriceInterface]>();

  constructor() {
    console.log("CoinGecoData constructor");
    this.httpClient = inject(HttpClient);
  }

}
