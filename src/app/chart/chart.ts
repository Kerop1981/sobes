import { Component, Input,  } from '@angular/core';

@Component({
  selector: 'app-chart',
  imports: [],
  template:`
  <p>количсетво данных:{{data?.length}}</p>
  ` ,
 
})
export class Chart {
@Input() data: any[] = []
}
