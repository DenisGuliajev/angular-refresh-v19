import { TestBed } from '@angular/core/testing';

import { CoinGecoData } from './coin-geco-data';

describe('CoinGecoData', () => {
  let service: CoinGecoData;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CoinGecoData);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
