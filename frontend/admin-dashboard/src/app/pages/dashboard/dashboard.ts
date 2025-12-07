import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import Chart from 'chart.js/auto';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.scss']
})
export class Dashboard implements OnInit {

  // 🟢 REQUIRED — your dashboard values
  stats = {
    activeUsers: 0,
    newUsers: 0,
    sales: 0
  };

  constructor() {}

  ngOnInit() {
    this.loadStats();
  }

  loadStats() {
    fetch('http://localhost:5000/api/analytics/stats')
      .then(res => res.json())
      .then(data => {
        console.log("📊 Stats Received → ", data);

        this.stats = data;  // <-- RESTORES stats

        this.showUserChart(data);
        this.showSalesChart(data);
      });
  }

  showUserChart(data:any) {
    new Chart("userChart", {
      type: 'bar',
      data: {
        labels: ['Active','New Users'],
        datasets:[{
          data:[data.activeUsers, data.newUsers],
          backgroundColor:['#007bff','#28a745']
        }]
      }
    });
  }

  showSalesChart(data:any) {
    new Chart("salesChart", {
      type:'line',
      data:{
        labels:['Total Sales'],
        datasets:[{
          data:[data.sales],
          borderColor:'#ff9800',
          borderWidth:3
        }]
      }
    });
  }

}
