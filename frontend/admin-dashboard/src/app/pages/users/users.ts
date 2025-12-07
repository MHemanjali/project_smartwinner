import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-users',
  standalone: true,
  templateUrl: './users.html',
  styleUrls: ['./users.scss'],
  imports: [CommonModule]
})
export class Users implements OnInit {

  users: any[] = [];

  constructor(private http: HttpClient) {
    console.log("🔥 Users Component Activated");
  }

  ngOnInit() {
    console.log("🚀 ngOnInit Executed");
    this.getUsers();
  }

  getUsers() {
    this.http.get<any[]>('http://localhost:5000/api/users/').subscribe(res => {
      console.log("UI RECEIVED USERS =>", res);
      this.users = res;
    });
  }
}
