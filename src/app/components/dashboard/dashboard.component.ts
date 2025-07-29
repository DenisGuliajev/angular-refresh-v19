import {Component, inject, OnInit} from '@angular/core';
import {MatGridListModule} from '@angular/material/grid-list';
import {MatMenuModule} from '@angular/material/menu';
import {MatIconModule} from '@angular/material/icon';
import {MatButtonModule} from '@angular/material/button';
import {MatCardModule} from '@angular/material/card';
import {DashboardCard} from '../dashboard-card/dashboard-card';
import {LiveDataRecordInterface} from '../../dictinary/live-data-record=interface';
import {MatDialog} from '@angular/material/dialog';
import {CryptoSelectorPopUpComponent} from '../crypto-selector-pop-up/crypto-selector-pop-up.component';
import {TileDataInterface} from '../../dictinary/tile-data-interface';
import {ActivatedRoute} from '@angular/router';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
  imports: [
    MatGridListModule,
    MatMenuModule,
    MatIconModule,
    MatButtonModule,
    MatCardModule,
    DashboardCard
  ]
})
export class DashboardComponent implements OnInit {
  private dialog = inject(MatDialog);
  private coinsList: LiveDataRecordInterface[] = [];
  private route = inject(ActivatedRoute);



  ngOnInit(): void {
    this.coinsList = this.route.snapshot.data['coinData'];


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

  /** Based on the screen size, switch from standard to one column per row */
  cards: TileDataInterface[] = [];
}
