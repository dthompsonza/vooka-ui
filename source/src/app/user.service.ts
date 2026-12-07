import { Injectable, signal } from '@angular/core';

export interface MockUser {
  id: string;
  displayName: string;
  email: string;
}

export interface MockAccount {
  id: string;
  name: string;
}

export interface MockProviderProfile {
  id: string;
  name: string;
}

@Injectable({ providedIn: 'root' })
export class UserService {
  readonly currentUser = signal<MockUser | null>(null);
  readonly account = signal<MockAccount | null>(null);
  readonly profiles = signal<MockProviderProfile[]>([]);

  signIn(): MockUser {
    const existingUser = this.currentUser();
    if (existingUser) {
      return existingUser;
    }

    const suffix = Math.floor(Math.random() * 1_000_000)
      .toString()
      .padStart(6, '0');
    const user: MockUser = {
      id: `demo-${suffix}`,
      displayName: `Demo User ${suffix}`,
      email: `demo.${suffix}@example.test`,
    };

    this.currentUser.set(user);
    return user;
  }

  createAccount(name: string): MockAccount {
    const user = this.currentUser();
    if (!user) {
      throw new Error('A signed-in demo user is required to create an account.');
    }

    const account: MockAccount = { id: user.id, name };
    this.account.set(account);
    return account;
  }

  addProfile(name: string): MockProviderProfile {
    const account = this.account();
    if (!account) {
      throw new Error('Create an account before adding a profile.');
    }

    const profile: MockProviderProfile = {
      id: `${account.id}-profile-${this.profiles().length + 1}`,
      name,
    };
    this.profiles.update((profiles) => [...profiles, profile]);
    return profile;
  }
}
