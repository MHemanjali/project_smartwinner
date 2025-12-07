import { Component } from '@angular/core';
import { BaseChartDirective, provideCharts } from 'ng2-charts';
import { ChartConfiguration } from 'chart.js';

@Component({
  selector: 'app-dashboard-charts',
  standalone: true,
  imports: [BaseChartDirective],
  providers: [provideCharts()],
  templateUrl: './charts.html',
  styleUrls: ['./charts.scss']
})
export class DashboardCharts {

  // 📈 Line Chart
  usersTrend: ChartConfiguration<'line'>['data'] = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        label: 'Daily Signups',
        data: [20, 35, 50, 45, 60, 80, 90],
        borderColor: '#4a90e2',
        backgroundColor: 'rgba(74,144,226,0.2)',
        fill: true
      }
    ]
  };

  // 🥧 Pie Chart
  roleDistribution: ChartConfiguration<'pie'>['data'] = {
    labels: ['Admin', 'Users'],
    datasets: [{ 
      data: [5, 120],
      backgroundColor: ['#ff4d4d', '#4da6ff']
    }]
  };
}
