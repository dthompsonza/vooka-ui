import { provideRouter, Router } from '@angular/router';
import { TestBed } from '@angular/core/testing';
import { PricingPage } from './pricing';
import { UserService } from '../../user.service';

describe('PricingPage', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PricingPage],
      providers: [
        provideRouter([
          { path: 'create-account', children: [] },
          { path: '', children: [] },
        ]),
      ],
    }).compileComponents();
  });

  it('shows Free as available and Paid as unavailable', async () => {
    const fixture = TestBed.createComponent(PricingPage);
    await fixture.whenStable();
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.free-plan h2')?.textContent).toContain('Free');
    expect(compiled.querySelector('.paid-plan h2')?.textContent).toContain('Paid');
    expect((compiled.querySelector('.paid-plan button') as HTMLButtonElement).disabled).toBe(true);
  });

  it('opens registration for signed-out visitors and simulates Google authentication', async () => {
    const fixture = TestBed.createComponent(PricingPage);
    const userService = TestBed.inject(UserService);
    const router = TestBed.inject(Router);
    await fixture.whenStable();
    fixture.detectChanges();

    (fixture.nativeElement.querySelector('.free-plan button') as HTMLButtonElement).click();
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('[role="dialog"]')).not.toBeNull();

    (
      fixture.nativeElement.querySelector(
        '[role="dialog"] button:not(.modal-close)',
      ) as HTMLButtonElement
    ).click();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(userService.currentUser()).not.toBeNull();
    expect(router.url).toBe('/create-account');
    expect(fixture.nativeElement.querySelector('[role="dialog"]')).toBeNull();
  });

  it('returns signed-in visitors who join Free to Home', async () => {
    const userService = TestBed.inject(UserService);
    userService.signIn();
    const fixture = TestBed.createComponent(PricingPage);
    const router = TestBed.inject(Router);
    await fixture.whenStable();

    (fixture.nativeElement.querySelector('.free-plan button') as HTMLButtonElement).click();
    await fixture.whenStable();

    expect(router.url).toBe('/');
    expect(fixture.nativeElement.querySelector('[role="dialog"]')).toBeNull();
  });
});
