import { Component } from '@angular/core';
import { Chart } from "../chart/chart";

@Component({
  selector: 'app-dashboard',
  imports: [Chart],
  standalone: true,
  template: `<app-chart [data]="bigData"></app-chart>`,
 
})
export class Dashboard {
  bigData = [...Array(10000).keys()].map((i) => ({
    id: i,
    value: Math.random(),
  }));

  constructor() {
    setInterval(() => {
      this.bigData = this.bigData.map((item) => ({
        ...item,
        value: Math.random(),
      }));
    }, 100);
  }
}
