import { Injectable, signal } from '@angular/core';
import { MassageCategorySlug, MassageClassification } from './data/mock-vooka-api';

export const massageCategoryOptions: ReadonlyArray<{
  id: MassageCategorySlug;
  name: MassageClassification;
}> = [
  { id: 'massage', name: 'Massage' },
  { id: 'sensual', name: 'Sensual Massage' },
  { id: 'healing', name: 'Healing/Spiritual Massage' },
  { id: 'sports', name: 'Sports Massage' },
];

export function isMassageCategorySlug(value: string | null): value is MassageCategorySlug {
  return massageCategoryOptions.some((category) => category.id === value);
}

export interface MockUser {
  id: string;
  displayName: string;
  email: string;
}

export interface MockAccount {
  id: string;
  name: string;
  defaultCategory: MassageCategorySlug | null;
}

export interface MockProviderProfile {
  id: string;
  name: string;
  category: MassageCategorySlug;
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

  createAccount(name: string, defaultCategory: MassageCategorySlug | null = null): MockAccount {
    const user = this.currentUser();
    if (!user) {
      throw new Error('A signed-in demo user is required to create an account.');
    }

    const account: MockAccount = { id: user.id, name, defaultCategory };
    this.account.set(account);
    return account;
  }

  addProfile(name: string, category?: MassageCategorySlug): MockProviderProfile {
    const account = this.account();
    if (!account) {
      throw new Error('Create an account before adding a profile.');
    }

    const selectedCategory = category ?? account.defaultCategory;
    if (!selectedCategory) {
      throw new Error('Select a category before adding a profile.');
    }

    const profile: MockProviderProfile = {
      id: `${account.id}-profile-${this.profiles().length + 1}`,
      name,
      category: selectedCategory,
    };
    this.profiles.update((profiles) => [...profiles, profile]);
    return profile;
  }
}
