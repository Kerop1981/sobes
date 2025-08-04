import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [CommonModule,FormsModule],
  template:`<form (ngSubmit)="onSubmit()">
      <input [(ngModel)]="username" name="username" placeholder="Username">
      <input [(ngModel)]="password" name="password" type="password" placeholder="Password">
      <button type="submit">Login</button>
    </form>` ,

})
export class Login {
 username = '';
 password = '';

  onSubmit() {
    console.log(this.username, this.password);
  }
}
