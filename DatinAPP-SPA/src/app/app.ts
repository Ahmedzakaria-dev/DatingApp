import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ValueComponent } from './Value/Value.component'; 

@Component({
  selector: 'app-root',
  standalone: true,          
  imports: [RouterOutlet, ValueComponent], 
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('App');
}