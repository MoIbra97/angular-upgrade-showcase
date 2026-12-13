import { Pipe, PipeTransform } from '@angular/core';
import { Priority } from './ticket.store';

const LABELS: Record<Priority, string> = { high: '🔴 High', medium: '🟠 Medium', low: '🟢 Low' };

/** Replaces the AngularJS `priorityLabel` filter. Pure pipe: runs only when its input changes. */
@Pipe({ name: 'priorityLabel' })
export class PriorityLabelPipe implements PipeTransform {
  transform(p: Priority): string {
    return LABELS[p] ?? p;
  }
}
