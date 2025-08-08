import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class App {
  //Interpolation example
  username:string='Siva';

  //Two-way binding example
  userInput:string ='';

  //Event binding example
  satHello()
  {
    alert('Hello ' + this.username+'!');
  }

  onUsernameInput(event: Event):void
  {
    this.username = (event.target as HTMLInputElement).value;
  }
}
