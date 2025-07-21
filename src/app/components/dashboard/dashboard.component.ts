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
import {Subscription} from 'rxjs';
import {CoinGecoData} from '../../services/coin-geco-data';
import {LiveDataRecordInterface} from '../../dictinary/live-data-record=interface';
import {ChartConfiguration} from 'chart.js';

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

  private coinGecoData = inject(CoinGecoData)
  private subscription: Subscription = new Subscription();

  public chartData: ChartConfiguration['data'] = {
    labels: ['January', 'February', 'March', 'April', 'May', 'June'],
    datasets: [
      {
        label: 'Bitcoin Price',
        data: [65, 59, 80, 81, 56, 55],
        borderColor: 'rgb(75, 192, 192)',
        backgroundColor: 'rgba(75, 192, 192, 0.2)',
        tension: 0.1
      }
    ]
  };

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
    console.log("unsubscribed?", this.subscription)
  }

  ngOnInit(): void {
    this.subscription.add(
      this.coinGecoData.coinsGeneralData$.subscribe(
        (data: LiveDataRecordInterface[]) => {
          console.log("data", data)
        }
      )
    );

  }

  private breakpointObserver = inject(BreakpointObserver);

  /** Based on the screen size, switch from standard to one column per row */
  cards = this.breakpointObserver.observe(Breakpoints.Handset).pipe(
    map(({matches}) => {
      return matches ? [
        {title: 'Card 1', cols: 1, rows: 1},
        {title: 'Card 2', cols: 1, rows: 1},
        {title: 'Card 3', cols: 1, rows: 1},
        {title: 'Card 4', cols: 1, rows: 1}
      ] : [
        {title: 'Card 1', cols: 2, rows: 1},
        {title: 'Card 2', cols: 1, rows: 1},
        {title: 'Card 3', cols: 1, rows: 2},
        {title: 'Card 4', cols: 1, rows: 1}
      ];
    })
  );
}
