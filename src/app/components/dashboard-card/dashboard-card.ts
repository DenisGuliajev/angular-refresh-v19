import {Component, Input, AfterViewInit, ViewChild, HostListener, OnInit, inject} from '@angular/core';
import {MatCardModule} from '@angular/material/card';
import {MatIconModule} from '@angular/material/icon';
import {MatButtonModule} from '@angular/material/button';
import {MatMenuModule} from '@angular/material/menu';
import {BaseChartDirective} from 'ng2-charts';
import {ChartConfiguration, ChartType} from 'chart.js';
import {TileDataInterface} from '../../dictinary/tile-data-interface';
import {NgIf} from '@angular/common';
import {CoinGecoData} from '../../services/coin-geco-data';
import {Subscription} from 'rxjs';
import {ChartData} from '../../dictinary/coin-historical-date-range-data-interface';
import {format, fromUnixTime} from 'date-fns';

@Component({
  selector: 'app-dashboard-card',
  imports: [
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatMenuModule,
    BaseChartDirective,
    NgIf
  ],
  templateUrl: './dashboard-card.html',
  styleUrl: './dashboard-card.scss'
})
export class DashboardCard implements OnInit, AfterViewInit {
  @ViewChild(BaseChartDirective) chart!: BaseChartDirective;
  @Input() card!: TileDataInterface;
  private subscription = new Subscription();
  private coinGecoData = inject(CoinGecoData)
  public chartData: ChartData | undefined;
  public chartType: ChartType = 'line';
  public chartWidth = 0;
  public chartHeight = 0;
  public chartOptions: ChartConfiguration['options'];

  @HostListener('window:resize')
  onResize() {
    this.updateChart();
  }
  ngOnInit(): void {
    this.updateTimeFrame(7);
    this.chartData = {
      labels: [],
      datasets: [
        {
          data: [],
          borderColor: 'rgb(75, 192, 192)',
          backgroundColor: 'rgba(75, 192, 192, 0.2)',
          tension: 0.1
        }
      ]
    };
    this.chartOptions = {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false,
        },
        title: {
          display: false,
          text: this.card.title
        }
      },
      animation: {
        duration: 500
      },
      scales: {
        x: {
          ticks: {
            autoSkip: true,
            maxRotation: 0
          }
        }
      }
    };
  }
  onExpandCard() {
    if (this.card) {
      this.card.cols = 2;
      this.card.rows = 2;
      this.updateChart();
    }
  }
  onShrinkCard() {
    if (this.card) {
      this.card.cols = 1;
      this.card.rows = 1;
      this.updateChart();
    }
  }
  ngAfterViewInit(): void {
    this.updateChart();
  }
  updateTimeFrame(number: number) {
    this.subscription.add(
      this.coinGecoData.coinHistoricalDateRangeData$(this.card.title, 'usd', number)
        .subscribe({
          next: value => {
            console.log(value)
            const newChartData: ChartData = {
              labels: [],
              datasets: [
                {
                  data: [],
                  borderColor: 'rgb(75, 192, 192)',
                  backgroundColor: 'rgba(75, 192, 192, 0.2)',
                  tension: 0.1
                }
              ]
            };
            value.prices.forEach(price => {
              newChartData.labels.push( format(fromUnixTime(price[0]/1000), 'dd/MM/yyyy'))
              newChartData.datasets[0].data.push(price[1])
            })
            this.chartData = newChartData

          },
          error: error => {
            console.log(error)
          },
          complete: () => {
            console.log('complete')
          }
        })
    )

  }

  private updateChart() {
    if (this.chart && this.chart.chart) {
      this.chart.chart.resize();
      this.chart.chart.update();
    }
  }
}
