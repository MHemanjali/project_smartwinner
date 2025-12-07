import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-main-layout',
  templateUrl: './main-layout.html',
  styleUrls: ['./main-layout.scss'],
  standalone: true,
  imports: [RouterOutlet, CommonModule]
})
export class MainLayout {

  isAdmin(): boolean {
    return localStorage.getItem('role') === 'admin';
  }

  logout(): void {
    localStorage.clear();
    location.href = '/login';
  }
}
