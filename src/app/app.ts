import {ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {BehaviorSubject, Observable, of, Subscription} from 'rxjs';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit{

  readonly TIMEOUT: number = 10000;
  readonly INTERVAL: number = 500;

  constructor(private cdr: ChangeDetectorRef) {
  }

  ngOnInit () {
    this.firstOption();
    this.secondOption();
  }


  data: number[] = [];
  message: string = '';
  dataObs: Observable<number[]> = of([]);
  sub!: Subscription;

  firstOption() {
    this.serviceMock();
    this.sub?.unsubscribe();
    this.sub = this.dataObs.subscribe(d => {
      this.data = d;
    })
  }

  private serviceMock() {
    let i: number = 0;
    let tab: number[] = [];
    const interval = setInterval(() => {
      i++;
      tab.push(i);
      const obs: Observable<number[]> = of([...tab])
      this.sub?.unsubscribe();
      this.sub = obs.subscribe(d => {
        this.data = d;
      });
      this.cdr.detectChanges();
    },this.INTERVAL)

    this.message = 'Start';

    setTimeout(() => {
      clearInterval(interval);
      this.message = 'Koniec';
      if (this.sub) {
        this.sub.unsubscribe();
      }
    },this.TIMEOUT)
  }

  data2: number[] = [];
  message2: string = '';
  sub2!: Subscription;
  bs: BehaviorSubject<number[]> = new BehaviorSubject<number[]>([]);
  dataObs2: Observable<number[]> = this.bs.asObservable();

  secondOption() {
    this.serviceMock2()
    this.sub2 = this.dataObs2.subscribe(d => {
      this.data2 = d
    });
  }

  private serviceMock2() {
    let i: number = 0;
    let tab: number[] = [];
    const interval = setInterval(() => {
      i++;
      tab.push(i)
      this.bs.next(tab);
    },this.INTERVAL)

    this.message2 = 'Start';

    setTimeout(() => {
      clearInterval(interval);
      this.message2 = 'Koniec';
      if (this.sub2) {
        this.sub2.unsubscribe();
      }
    },this.TIMEOUT)
  }


}
