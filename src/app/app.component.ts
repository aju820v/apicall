import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ApicallComponent } from './apicall/apicall.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ApicallComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'apicall';
}
