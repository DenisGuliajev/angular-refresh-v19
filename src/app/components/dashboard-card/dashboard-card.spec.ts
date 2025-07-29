
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { of } from 'rxjs';
import { Chart, CategoryScale, LinearScale, LineController, LineElement, PointElement, Tooltip } from 'chart.js';

import { DashboardCard } from './dashboard-card';
import { CoinGecoData } from '../../services/coin-geco-data';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';

// Register Chart.js components for testing
Chart.register(CategoryScale, LinearScale, LineController, LineElement, PointElement, Tooltip);

describe('DashboardCard', () => {
  let component: DashboardCard;
  let fixture: ComponentFixture<DashboardCard>;
  let coinGecoDataSpy: jasmine.SpyObj<CoinGecoData>;

  beforeEach(async () => {
    const spy = jasmine.createSpyObj('CoinGecoData', ['coinHistoricalDateRangeData$']);

    await TestBed.configureTestingModule({
      imports: [DashboardCard, HttpClientTestingModule, NoopAnimationsModule],
      providers: [
        { provide: CoinGecoData, useValue: spy }
      ]
    })
      .compileComponents();

    fixture = TestBed.createComponent(DashboardCard);
    component = fixture.componentInstance;
    coinGecoDataSpy = TestBed.inject(CoinGecoData) as jasmine.SpyObj<CoinGecoData>;

    // Set up the card input before detectChanges
    component.card = { title: 'Bitcoin', cols: 1, rows: 1 };

    // Mock the service method
    coinGecoDataSpy.coinHistoricalDateRangeData$.and.returnValue(of({
      prices: [
        [1625097600000, 100],
        [1625184000000, 200],
      ],
      market_caps: [],
      total_volumes: []
    }));

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should expand the card and update its dimensions', () => {
    component.card = { title: 'Example', cols: 1, rows: 1 };
    component.onExpandCard();
    expect(component.card.cols).toBe(2);
    expect(component.card.rows).toBe(2);
  });

  it('should shrink the card and update its dimensions', () => {
    component.card = { title: 'Example', cols: 2, rows: 2 };
    component.onShrinkCard();
    expect(component.card.cols).toBe(1);
    expect(component.card.rows).toBe(1);
  });

  it('should call updateChart when window is resized', () => {
    spyOn(component as any, 'updateChart');
    component.onResize();
    expect((component as any).updateChart).toHaveBeenCalled();
  });

  it('should update chartData when updateTimeFrame is called', () => {
    const fakeData = {
      prices: [
        [1625097600000, 100],
        [1625184000000, 200],
      ],
      market_caps: [],
      total_volumes: []
    };

    // @ts-ignore
    coinGecoDataSpy.coinHistoricalDateRangeData$.and.returnValue(of(fakeData));

    component.card = { title: 'Bitcoin', cols: 1, rows: 1 };
    component.updateTimeFrame(7);

    expect(coinGecoDataSpy.coinHistoricalDateRangeData$).toHaveBeenCalledWith('Bitcoin', 'usd', 7);
  });

  it('should initialize chartData and chartOptions in ngOnInit', () => {
    component.card = { title: 'Bitcoin', cols: 1, rows: 1 };
    component.ngOnInit();

    expect(component.chartData).toBeDefined();
    expect(component.chartOptions).toBeDefined();
    expect(component.chartOptions?.plugins?.title?.text).toEqual('Bitcoin');
  });
});
