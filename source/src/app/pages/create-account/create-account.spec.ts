import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { UserService } from '../../user.service';
import { CreateAccountPage } from './create-account';

describe('CreateAccountPage', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateAccountPage],
      providers: [
        provideRouter([{ path: 'profiles/new', children: [] }]),
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              queryParamMap: convertToParamMap({ category: 'healing' }),
            },
          },
        },
      ],
    }).compileComponents();
  });

  it('stores the JoinProfile category as the new account default', async () => {
    const userService = TestBed.inject(UserService);
    userService.signIn();
    const fixture = TestBed.createComponent(CreateAccountPage);
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Healing/Spiritual Massage');
    fixture.nativeElement
      .querySelector('form')
      .dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    await fixture.whenStable();

    expect(userService.account()?.defaultCategory).toBe('healing');
  });
});
