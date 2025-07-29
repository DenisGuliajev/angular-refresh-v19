import {TestBed} from '@angular/core/testing';
import {HttpClientTestingModule, HttpTestingController} from '@angular/common/http/testing';
import {CoinGecoData} from './coin-geco-data';
import {LiveDataRecordInterface} from '../dictinary/live-data-record=interface';
import {CoinHistoricalDateRangeDataInterface} from '../dictinary/coin-historical-date-range-data-interface';
import {NoopAnimationsModule} from '@angular/platform-browser/animations';

describe('CoinGecoData', () => {
  let service: CoinGecoData;
    let httpMock: HttpTestingController;

    beforeEach(() => {
        TestBed.configureTestingModule({
            imports: [HttpClientTestingModule, NoopAnimationsModule],
        });
        service = TestBed.inject(CoinGecoData);
        httpMock = TestBed.inject(HttpTestingController);
    });

    afterEach(() => {
        httpMock.verify(); // Ensure that no HTTP requests are pending
    });

    it('should be created', () => {
        expect(service).toBeTruthy();
  });

  it('should fetch coins general data with the correct URL', () => {
      const mockResponse: LiveDataRecordInterface[] = []; // Replace with appropriate mock data if necessary
      service.coinsGeneralData$.subscribe((data) => {
          expect(data).toEqual(mockResponse);
      });

      const req = httpMock.expectOne('https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd');
      expect(req.request.method).toBe('GET');
      req.flush(mockResponse); // Resolve the Observable with mockResponse
  });

    it('should fetch coin historical data for given parameters', () => {
        const coinId = 'bitcoin';
        const mockResponse: CoinHistoricalDateRangeDataInterface = {
          market_caps: [],
          prices: [],
          total_volumes: []
        }; // Replace with realistic mock data if needed
        service.coinHistoricalDateRangeData$(coinId, 'usd', 30).subscribe((data) => {
            expect(data).toEqual(mockResponse);
        });

        const req = httpMock.expectOne(
            'https://api.coingecko.com/api/v3/coins/bitcoin/market_chart?vs_currency=usd&days=30'
        );
        expect(req.request.method).toBe('GET');
        req.flush(mockResponse); // Resolve the Observable with mockResponse
    });
});
