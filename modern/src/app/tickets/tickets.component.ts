import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { Priority, TicketStore } from './ticket.store';
import { PriorityLabelPipe } from './priority-label.pipe';

/** Replaces TicketsCtrl + its $scope. Standalone, OnPush, signals, built-in control flow. */
@Component({
  selector: 'app-tickets',
  imports: [PriorityLabelPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <h1>Support tickets ({{ store.openCount() }} open)</h1>

    <form (submit)="add($event)">
      <input #title [value]="newTitle()" (input)="newTitle.set(title.value)"
             placeholder="New ticket title" aria-label="New ticket title" />
      <select #prio [value]="newPriority()" (change)="newPriority.set($any(prio.value))" aria-label="Priority">
        <option value="high">High</option>
        <option value="medium">Medium</option>
        <option value="low">Low</option>
      </select>
      <button type="submit">Add</button>
    </form>

    <label>
      <input type="checkbox" [checked]="showDone()" (change)="showDone.set(!showDone())" /> Show done
    </label>

    <ul>
      @for (t of visible(); track t.id) {
        <li [class.done]="t.done">
          <input type="checkbox" [checked]="t.done" (change)="store.toggle(t.id)" [attr.aria-label]="'Toggle ' + t.title" />
          {{ t.title }} — {{ t.priority | priorityLabel }}
          <button type="button" (click)="store.remove(t.id)" [attr.aria-label]="'Remove ' + t.title">✕</button>
        </li>
      }
    </ul>
    @if (store.tickets().length === 0) {
      <p>No tickets.</p>
    }
  `,
  styles: `.done { text-decoration: line-through; opacity: .6 }`,
})
export class TicketsComponent {
  protected readonly store = inject(TicketStore);
  protected readonly newTitle = signal('');
  protected readonly newPriority = signal<Priority>('medium');
  protected readonly showDone = signal(true);
  protected readonly visible = computed(() =>
    this.showDone() ? this.store.tickets() : this.store.tickets().filter((t) => !t.done),
  );

  protected add(event: Event): void {
    event.preventDefault();
    this.store.add(this.newTitle(), this.newPriority());
    this.newTitle.set('');
  }
}
