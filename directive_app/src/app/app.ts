import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NgIf,NgFor,NgSwitch,NgSwitchCase,NgSwitchDefault,NgClass } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,NgIf, NgFor, NgSwitch, NgSwitchCase, NgSwitchDefault, NgClass],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  
  isVisible:boolean = false;

  fruits:string[] = ['Apple', 'Banana', 'Cherry', 'Kiwi'];
}
