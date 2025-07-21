import {Component, inject, OnDestroy, OnInit} from '@angular/core';
import {BreakpointObserver, Breakpoints} from '@angular/cdk/layout';
import {map} from 'rxjs/operators';
import {AsyncPipe} from '@angular/common';
import {MatGridListModule} from '@angular/material/grid-list';
import {MatMenuModule} from '@angular/material/menu';
import {MatIconModule} from '@angular/material/icon';
import {MatButtonModule} from '@angular/material/button';
import {MatCardModule} from '@angular/material/card';
import {DashboardCard} from '../dashboard-card/dashboard-card';
import {Observable, Subscription} from 'rxjs';
import {CoinGecoData} from '../../services/coin-geco-data';
import {LiveDataRecordInterface} from '../../dictinary/live-data-record=interface';
import {ChartConfiguration} from 'chart.js';
import {MatDialog} from '@angular/material/dialog';
import {CryptoSelectorPopUpComponent} from '../crypto-selector-pop-up/crypto-selector-pop-up.component';
import {TileDataInterface} from '../../dictinary/tile-data-interface';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
  imports: [
    AsyncPipe,
    MatGridListModule,
    MatMenuModule,
    MatIconModule,
    MatButtonModule,
    MatCardModule,
    DashboardCard
  ]
})
export class DashboardComponent implements OnInit, OnDestroy {
  private dialog = inject(MatDialog);
  private coinsList: LiveDataRecordInterface[] = [];

  private coinGecoData = inject(CoinGecoData)
  private subscription: Subscription = new Subscription();

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
    console.log("unsubscribed?", this.subscription)
  }

  ngOnInit(): void {
    this.subscription.add(
      this.coinGecoData.coinsGeneralData$.subscribe(
        (data: LiveDataRecordInterface[]) => {
          this.coinsList = data;
          console.log("data", data)
        }
      )
    );

  }

  openAddDialog(): void {
    const dialogRef = this.dialog.open(
      CryptoSelectorPopUpComponent,
      {
        width: '400px',
        data: {
          title: 'Add New Coin',
          coins: this.coinsList
        }
      });

    dialogRef.afterClosed().subscribe((result: { name: string }) => {
      if (result) {
        console.log('New item added:', result);
        // Handle the new item data here
        this.cards.push({
          cols: 1,
          rows: 1,
          title: result.name
        });
      }
    });
  }


  private breakpointObserver = inject(BreakpointObserver);

  /** Based on the screen size, switch from standard to one column per row */
  cards: TileDataInterface[] = [];
}
