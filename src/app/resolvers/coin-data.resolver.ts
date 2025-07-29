import { ResolveFn } from '@angular/router';
import {LiveDataRecordInterface} from '../dictinary/live-data-record=interface';
import {CoinGecoData} from '../services/coin-geco-data';
import {inject} from '@angular/core';

export const coinDataResolver: ResolveFn<LiveDataRecordInterface[]> = () => {
  return inject(CoinGecoData).coinsGeneralData$;
};
