import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { Observable } from 'rxjs';

import { Store } from '@ngrx/store';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-counter-output',
  templateUrl: './counter-output.component.html',
  styleUrls: ['./counter-output.component.css'],
  standalone: true,
  imports:[AsyncPipe]
})
export class CounterOutputComponent {
  private store = inject(Store<{counterValue:Number}>)
  count$!:Observable<Number>;

  constructor() {
    this.count$ = this.store.select('counterValue')
  }
}
