import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { massageCategoryOptions, UserService } from '../../user.service';
import type { MassageCategorySlug } from '../../data/mock-vooka-api';

@Component({
  imports: [MatButtonModule, RouterLink],
  selector: 'app-add-profile-page',
  styleUrl: './add-profile.scss',
  templateUrl: './add-profile.html',
})
export class AddProfilePage {
  protected profileName = '';
  protected category: MassageCategorySlug | '' = '';
  protected errorMessage = '';
  protected readonly categories = massageCategoryOptions;

  constructor(protected readonly userService: UserService) {
    this.category = userService.account()?.defaultCategory ?? '';
  }

  protected updateProfileName(event: Event): void {
    this.profileName = (event.target as HTMLInputElement).value;
  }

  protected updateCategory(event: Event): void {
    const category = (event.target as HTMLSelectElement).value;
    this.category = this.categories.find((option) => option.id === category)?.id ?? '';
  }

  protected addProfile(event: SubmitEvent): void {
    event.preventDefault();
    const name = this.profileName.trim();
    if (!this.userService.account()) {
      this.errorMessage = 'Create an account before adding a profile.';
      return;
    }
    if (!name) {
      this.errorMessage = 'Enter a profile name.';
      return;
    }
    if (!this.category) {
      this.errorMessage = 'Select a category for this profile.';
      return;
    }

    this.userService.addProfile(name, this.category);
    this.profileName = '';
    this.errorMessage = '';
  }
}
