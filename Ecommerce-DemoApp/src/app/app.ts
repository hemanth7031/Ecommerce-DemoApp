import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from '../components/header/header';
import { ProductsList } from '../components/pages/products-list/products-list';



@Component({
  selector: 'app-root',
  imports: [Header, ProductsList, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('angular-ecomm');
}
