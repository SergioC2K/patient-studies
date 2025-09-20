import { Component, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './shared/components';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  protected readonly title = signal('propuesta-softman');

  ngOnInit(): void {
    window.addEventListener('storage', (event: StorageEvent) => {
      console.log(event);
    });
  }
}
