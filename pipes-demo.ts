import { AsyncPipe, CurrencyPipe, DatePipe, DecimalPipe, KeyValuePipe, LowerCasePipe, PercentPipe, SlicePipe, TitleCasePipe, UpperCasePipe } from '@angular/common';
import { Component } from '@angular/core';
import { interval } from 'rxjs';
import { map } from 'rxjs/operators';


@Component({
  selector: 'app-pipes-demo',
  imports: [DatePipe, UpperCasePipe, LowerCasePipe, CurrencyPipe, SlicePipe, DecimalPipe, AsyncPipe, PercentPipe, KeyValuePipe, TitleCasePipe],
  templateUrl: './pipes-demo.html',
  styleUrl: './pipes-demo.css',
})
export class PipesDemo {
presentDate = new Date();
price = 2000;
Fruits = ["Apple", "Orange", "Grapes", "Mango","Kiwi", "Pomegranate"];
time$ = interval(1000).pipe(map(val => new Date()));
decimalNum1: number = 8.758963;
decimalNum2: number = 5.43;
percentage: number = 0.75;
title: string = "TITLE CASE";
userInfo = {
  name: 'Martin Villanueva',
  age: 22,
  city: 'Angeles'
};
}
