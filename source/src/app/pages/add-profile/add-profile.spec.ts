import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { UserService } from '../../user.service';
import { AddProfilePage } from './add-profile';

describe('AddProfilePage', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddProfilePage],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('uses the account default category for a new profile', () => {
    const userService = TestBed.inject(UserService);
    userService.signIn();
    userService.createAccount('Sample Practice', 'sensual');
    const fixture = TestBed.createComponent(AddProfilePage);
    fixture.detectChanges();

    const category = fixture.nativeElement.querySelector('#profile-category') as HTMLSelectElement;
    expect(category.value).toBe('sensual');

    const name = fixture.nativeElement.querySelector('#profile-name') as HTMLInputElement;
    name.value = 'Sample Profile';
    name.dispatchEvent(new Event('input'));
    fixture.nativeElement
      .querySelector('form')
      .dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));

    expect(userService.profiles()[0]?.category).toBe('sensual');
  });

  it('requires a category when the account has no default', () => {
    const userService = TestBed.inject(UserService);
    userService.signIn();
    userService.createAccount('Sample Practice');
    const fixture = TestBed.createComponent(AddProfilePage);
    fixture.detectChanges();

    const name = fixture.nativeElement.querySelector('#profile-name') as HTMLInputElement;
    name.value = 'Sample Profile';
    name.dispatchEvent(new Event('input'));
    fixture.nativeElement
      .querySelector('form')
      .dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    fixture.detectChanges();

    expect(userService.profiles()).toHaveLength(0);
    expect(fixture.nativeElement.textContent).toContain('Select a category for this profile.');
  });
});
