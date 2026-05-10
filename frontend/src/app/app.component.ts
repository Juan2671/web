// ============================================
// GazFazt - Componente Principal
// ============================================
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ToastContainerComponent } from './components/toast-container/toast-container.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, ToastContainerComponent],
  template: `
    <router-outlet></router-outlet>
    <app-toast-container />
  `,
  styles: [`:host { display: block; min-height: 100vh; }`]
})
export class AppComponent {
  title = 'GazFazt';
}
