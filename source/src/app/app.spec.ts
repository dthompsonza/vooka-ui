import { provideRouter } from '@angular/router';
import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { UserService } from './user.service';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('renders the VOOKA demo shell and navigation', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.brand-name')?.textContent).toContain('VOOKA');
    expect(compiled.querySelector('.demo-notice')?.textContent).toContain('Demo preview');
    expect(compiled.querySelector('.auth-link')?.textContent).toContain('Sign in');
    expect(compiled.querySelector('.desktop-nav')?.textContent).toContain('Pricing');
  });

  it('signs in with a generated demo user from the menu action', async () => {
    const fixture = TestBed.createComponent(App);
    const userService = TestBed.inject(UserService);
    await fixture.whenStable();
    fixture.detectChanges();

    fixture.nativeElement.querySelector('.auth-link').click();
    fixture.detectChanges();

    expect(userService.currentUser()).not.toBeNull();
    expect(fixture.nativeElement.querySelector('.signed-in')?.textContent).toContain('Demo User');
  });
});
