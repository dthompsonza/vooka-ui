import { TestBed } from '@angular/core/testing';
import { UserService } from './user.service';

describe('UserService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('creates a temporary user, account, and provider profile', () => {
    const service = TestBed.inject(UserService);
    const user = service.signIn();
    service.createAccount('Sample Practice', 'massage');
    const profile = service.addProfile('Sample Profile');

    expect(user.displayName).toContain('Demo User');
    expect(service.currentUser()?.id).toBe(user.id);
    expect(service.account()?.name).toBe('Sample Practice');
    expect(service.account()?.defaultCategory).toBe('massage');
    expect(profile.category).toBe('massage');
    expect(service.profiles()).toEqual([profile]);
  });

  it('requires a category when the account has no default', () => {
    const service = TestBed.inject(UserService);
    service.signIn();
    service.createAccount('Sample Practice');

    expect(() => service.addProfile('Sample Profile')).toThrow(
      'Select a category before adding a profile.',
    );
    expect(service.addProfile('Sample Profile', 'sports').category).toBe('sports');
  });

  it('reuses the current mock user until the page state is reset', () => {
    const service = TestBed.inject(UserService);

    expect(service.signIn()).toBe(service.signIn());
  });
});
