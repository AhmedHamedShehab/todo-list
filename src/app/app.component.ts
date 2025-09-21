import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
// Ensure these imports precisely match the class names (HeaderComponent, FooterComponent)
import { HeaderComponent } from './header/header.component';
import { FooterComponent } from './footer/footer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    HeaderComponent, // Use the correct class name here
    FooterComponent  // Use the correct class name here
  ],
  template: `
    <app-header></app-header>
    <main>
      <router-outlet></router-outlet>
    </main>
    <app-footer></app-footer>
  `,
  styles: [
    `
      /* Basic styling to ensure footer sticks to bottom if content is short */
      :host {
        display: flex;
        flex-direction: column;
        min-height: 100vh;
      }
      main {
        flex: 1; /* Makes main content take up available space */
      }
    `
  ]
})
export class AppComponent {
  title = 'todo-app';
}
