import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  it('renders the tickets feature', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    expect((fixture.nativeElement as HTMLElement).querySelector('app-tickets')).toBeTruthy();
  });
});
