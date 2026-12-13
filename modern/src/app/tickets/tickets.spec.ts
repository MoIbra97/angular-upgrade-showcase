import { TestBed } from '@angular/core/testing';
import { TicketStore } from './ticket.store';
import { TicketsComponent } from './tickets.component';
import { PriorityLabelPipe } from './priority-label.pipe';

describe('TicketStore (replaces TicketService)', () => {
  let store: TicketStore;
  beforeEach(() => { store = TestBed.inject(TicketStore); });

  it('starts with 3 tickets, 2 open', () => {
    expect(store.tickets().length).toBe(3);
    expect(store.openCount()).toBe(2);
  });

  it('adds trimmed tickets and ignores blank titles', () => {
    store.add('  New bug  ', 'high');
    store.add('   ', 'low');
    expect(store.tickets().length).toBe(4);
    expect(store.tickets()[3].title).toBe('New bug');
    expect(store.openCount()).toBe(3);
  });

  it('toggles and removes immutably', () => {
    const before = store.tickets();
    store.toggle(1);
    expect(store.tickets()).not.toBe(before);
    expect(store.openCount()).toBe(1);
    store.remove(2);
    expect(store.tickets().map((t) => t.id)).toEqual([1, 3]);
  });
});

describe('PriorityLabelPipe (replaces priorityLabel filter)', () => {
  it('maps priorities to labels', () => {
    expect(new PriorityLabelPipe().transform('high')).toContain('High');
  });
});

describe('TicketsComponent (replaces TicketsCtrl)', () => {
  it('renders open count and hides done tickets when unchecked', async () => {
    const fixture = TestBed.createComponent(TicketsComponent);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('h1')?.textContent).toContain('2 open');
    expect(el.querySelectorAll('li').length).toBe(3);

    (el.querySelector('label input') as HTMLInputElement).dispatchEvent(new Event('change'));
    await fixture.whenStable();
    expect(el.querySelectorAll('li').length).toBe(2);
  });

  it('adds a ticket through the form', async () => {
    const fixture = TestBed.createComponent(TicketsComponent);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    const input = el.querySelector('form input') as HTMLInputElement;
    input.value = 'Broken chart';
    input.dispatchEvent(new Event('input'));
    el.querySelector('form')!.dispatchEvent(new Event('submit'));
    await fixture.whenStable();
    expect(el.textContent).toContain('Broken chart');
    expect(el.querySelector('h1')?.textContent).toContain('3 open');
  });
});
