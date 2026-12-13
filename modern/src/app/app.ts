import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TicketsComponent } from './tickets/tickets.component';

@Component({
  selector: 'app-root',
  imports: [TicketsComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<main><app-tickets /></main>`,
})
export class App {}
