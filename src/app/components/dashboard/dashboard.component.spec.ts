import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute } from '@angular/router';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { of } from 'rxjs';
import { Chart, CategoryScale, LinearScale, LineController, LineElement, PointElement, Tooltip } from 'chart.js';
import { DashboardComponent } from './dashboard.component';
import { CryptoSelectorPopUpComponent } from '../crypto-selector-pop-up/crypto-selector-pop-up.component';
import { CoinGecoData } from '../../services/coin-geco-data';
import {NoopAnimationsModule} from '@angular/platform-browser/animations';

// Register Chart.js components for testing
Chart.register(CategoryScale, LinearScale, LineController, LineElement, PointElement, Tooltip);

describe('DashboardComponent', () => {
  let component: DashboardComponent;
  let fixture: ComponentFixture<DashboardComponent>;
  let matDialogSpy: jasmine.SpyObj<MatDialog>;
  let activatedRouteStub: Partial<ActivatedRoute>;
  let coinGecoDataSpy: jasmine.SpyObj<CoinGecoData>;

  beforeEach(() => {
    matDialogSpy = jasmine.createSpyObj('MatDialog', ['open']);
    coinGecoDataSpy = jasmine.createSpyObj('CoinGecoData', ['coinHistoricalDateRangeData$']);

    // @ts-ignore
    activatedRouteStub = {
      snapshot: {
        data: {
          coinData: [{ name: 'Bitcoin' }, { name: 'Ethereum' }]
        }
      }
    } as Partial<ActivatedRoute>;

    // Mock the service method to return observable
    coinGecoDataSpy.coinHistoricalDateRangeData$.and.returnValue(of({
      prices: [[1625097600000, 100]],
      market_caps: [],
      total_volumes: []
    }));

    TestBed.configureTestingModule({
      imports: [DashboardComponent, HttpClientTestingModule, NoopAnimationsModule],
      providers: [
        { provide: MatDialog, useValue: matDialogSpy },
        { provide: ActivatedRoute, useValue: activatedRouteStub },
        { provide: CoinGecoData, useValue: coinGecoDataSpy }
      ]
    });

    fixture = TestBed.createComponent(DashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should compile', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize coinsList with route snapshot data on ngOnInit', () => {
    expect((component as any)['coinsList']).toEqual([{ name: 'Bitcoin' }, { name: 'Ethereum' }]);
  });

  it('should open MatDialog when openAddDialog is called', () => {
    const mockDialogRef = {
      afterClosed: () => of({ name: 'Litecoin' })
    };
    matDialogSpy.open.and.returnValue(mockDialogRef as any);

    component.openAddDialog();

    expect(matDialogSpy.open).toHaveBeenCalledWith(
      CryptoSelectorPopUpComponent,
      jasmine.objectContaining({
        width: '400px',
        data: {
          title: 'Add New Coin',
          coins: (component as any)['coinsList']
        }
      })
    );
  });

  it('should handle dialog result and add new card on close', () => {
    (component as any)['cards'] = [];
    const mockDialogRef = {
      afterClosed: () => of({ name: 'Litecoin' })
    };
    matDialogSpy.open.and.returnValue(mockDialogRef as any);

    component.openAddDialog();

    expect((component as any)['cards']).toEqual([
      { title: 'Litecoin', cols: 1, rows: 1 }
    ]);
  });
});
