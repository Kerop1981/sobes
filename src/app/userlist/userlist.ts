import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { catchError, of, retry, tap } from 'rxjs';
import { ajax } from 'rxjs/ajax';

@Component({
  selector: 'app-userlist',
  imports: [],
  template: ` <div *ngFor="let user of users">
      {{ user.name }} - {{ user.email }}
    </div>
    <button (click)="loadUsers()">Load Users</button>`,

})
export class Userlist {
users: any[] = [];

  constructor(private http: HttpClient) {}

  //  loadUsers() {
  //    this.http.get('https://api.example.com/users').subscribe((data: any) => {
  //      this.users = data;
  //    });
  //  }

  //  loadYou = 'https://api.example.com/users'

  //  user = ajax(this.loadYou)

  //  subscriber = this.user.subscribe(
  //   res => console.log(res)
  //   err => console.log(err)
  //  )

  loadUsers(){
    this.http.get('https://api.example.com/users')
    .pipe(
      tap(() => console.log('думаю')),
      retry(1),
      catchError((err) => {
        console.log(err)
        return of([])
      })
    ).subscribe((data: any) => {
    this.users = data
  });

  } 
  
}
