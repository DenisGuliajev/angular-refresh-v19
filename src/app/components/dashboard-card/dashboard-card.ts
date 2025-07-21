import {Component, Input, AfterViewInit, ViewChild, HostListener} from '@angular/core';
import {MatCardModule} from '@angular/material/card';
import {MatIconModule} from '@angular/material/icon';
import {MatButtonModule} from '@angular/material/button';
import {MatMenuModule} from '@angular/material/menu';
import {BaseChartDirective} from 'ng2-charts';
import {ChartConfiguration, ChartType} from 'chart.js';

@Component({
  selector: 'app-dashboard-card',
  imports: [
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatMenuModule,
    BaseChartDirective
  ],
  templateUrl: './dashboard-card.html',
  styleUrl: './dashboard-card.scss'
})
export class DashboardCard implements AfterViewInit {
  @ViewChild(BaseChartDirective) chart!: BaseChartDirective;
  @Input() card = {
    cols: 1,
    rows: 1,
    title: ""
  };
  @Input() chartData: ChartConfiguration['data'] = {
    labels: ['January', 'February', 'March', 'April', 'May', 'June', 'January', 'February', 'March', 'April'],
    datasets: [
      {
        label: 'Bitcoin Price',
        data: [65, 59, 80, 81, 56, 55, 21, 35, 45, 50],
        borderColor: 'rgb(75, 192, 192)',
        backgroundColor: 'rgba(75, 192, 192, 0.2)',
        tension: 0.1
      }
    ]
  }

  // Moved from DashboardComponent
  public chartType: ChartType = 'line';
  public chartWidth = 0;
  public chartHeight = 0;
  public chartOptions: ChartConfiguration['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
      },
      title: {
        display: true,
        text: 'Cryptocurrency Price Chart'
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

  @HostListener('window:resize')
  onResize() {
    this.updateChart();
  }

  private updateChart() {
    if (this.chart && this.chart.chart) {
      this.chart.chart.resize();
      this.chart.chart.update();
    }
  }
}
