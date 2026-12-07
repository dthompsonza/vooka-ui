import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { UserService } from '../../user.service';

@Component({
  imports: [MatButtonModule, RouterLink],
  selector: 'app-add-profile-page',
  styleUrl: './add-profile.scss',
  templateUrl: './add-profile.html',
})
export class AddProfilePage {
  protected profileName = '';
  protected errorMessage = '';

  constructor(protected readonly userService: UserService) {}

  protected updateProfileName(event: Event): void {
    this.profileName = (event.target as HTMLInputElement).value;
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

    this.userService.addProfile(name);
    this.profileName = '';
    this.errorMessage = '';
  }
}
