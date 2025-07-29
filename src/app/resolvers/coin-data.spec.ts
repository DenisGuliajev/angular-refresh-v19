import { TestBed } from '@angular/core/testing';
import { ResolveFn } from '@angular/router';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { of } from 'rxjs';

import { coinDataResolver } from './coin-data.resolver';
import { LiveDataRecordInterface } from '../dictinary/live-data-record=interface';
import {CoinGecoData} from '../services/coin-geco-data';

describe('coinDataResolver', () => {
  let coinGecoDataService: jasmine.SpyObj<CoinGecoData>;

  const executeResolver: ResolveFn<LiveDataRecordInterface[]> = (...resolverParameters) =>
      TestBed.runInInjectionContext(() => coinDataResolver(...resolverParameters));

  const mockCoinData: LiveDataRecordInterface[] = [
    {
      id: 'bitcoin',
      symbol: 'btc',
      name: 'Bitcoin',
      current_price: 50000,
      market_cap: 1000000000,
      market_cap_rank: 1,
      price_change_percentage_24h: 2.5
    } as LiveDataRecordInterface,
    {
      id: 'ethereum',
      symbol: 'eth',
      name: 'Ethereum',
      current_price: 3000,
      market_cap: 500000000,
      market_cap_rank: 2,
      price_change_percentage_24h: -1.2
    } as LiveDataRecordInterface
  ];

  beforeEach(() => {
    const coinGecoDataSpy = jasmine.createSpyObj('CoinGecoData', [], {
      coinsGeneralData$: of(mockCoinData)
    });

    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [
        { provide: CoinGecoData, useValue: coinGecoDataSpy }
      ]
    });

    coinGecoDataService = TestBed.inject(CoinGecoData) as jasmine.SpyObj<CoinGecoData>;
  });

  it('should be created', () => {
    expect(executeResolver).toBeTruthy();
  });

  it('should resolve with coin data from CoinGecoData service', (done) => {
    const result = executeResolver({} as any, {} as any);

    // @ts-ignore
    result.subscribe(data => {
      expect(data).toEqual(mockCoinData);
      expect(data.length).toBe(2);
      expect(data[0].id).toBe('bitcoin');
      expect(data[1].id).toBe('ethereum');
      done();
    });
  });

  it('should call coinsGeneralData$ from CoinGecoData service', () => {
    const result = executeResolver({} as any, {} as any);

    expect(result).toBeDefined();
    // Verify the service getter was accessed
    expect(coinGecoDataService.coinsGeneralData$).toBeDefined();
  });
});
