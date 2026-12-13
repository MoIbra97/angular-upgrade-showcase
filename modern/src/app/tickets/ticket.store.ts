import { Injectable, computed, signal } from '@angular/core';

export type Priority = 'high' | 'medium' | 'low';
export interface Ticket { id: number; title: string; priority: Priority; done: boolean; }

/** Replaces the AngularJS TicketService: immutable updates + signals instead of shared mutable arrays. */
@Injectable({ providedIn: 'root' })
export class TicketStore {
  private nextId = 4;
  private readonly _tickets = signal<Ticket[]>([
    { id: 1, title: 'Login page slow', priority: 'high', done: false },
    { id: 2, title: 'Typo in footer', priority: 'low', done: true },
    { id: 3, title: 'Export to Excel fails', priority: 'medium', done: false },
  ]);

  readonly tickets = this._tickets.asReadonly();
  /** Was $scope.openCount() re-run on every digest; now recalculated only when tickets change. */
  readonly openCount = computed(() => this._tickets().filter((t) => !t.done).length);

  add(title: string, priority: Priority): void {
    const clean = title.trim();
    if (!clean) return;
    this._tickets.update((list) => [...list, { id: this.nextId++, title: clean, priority, done: false }]);
  }

  toggle(id: number): void {
    this._tickets.update((list) => list.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  }

  remove(id: number): void {
    this._tickets.update((list) => list.filter((t) => t.id !== id));
  }
}
