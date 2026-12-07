import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { UserService } from '../../user.service';

@Component({
  imports: [MatButtonModule, RouterLink],
  selector: 'app-create-account-page',
  styleUrl: './create-account.scss',
  templateUrl: './create-account.html',
})
export class CreateAccountPage {
  protected accountName: string;
  protected errorMessage = '';

  constructor(
    protected readonly userService: UserService,
    private readonly router: Router,
  ) {
    this.accountName = userService.currentUser()?.displayName ?? '';
  }

  protected updateAccountName(event: Event): void {
    this.accountName = (event.target as HTMLInputElement).value;
  }

  protected createAccount(event: SubmitEvent): void {
    event.preventDefault();
    const name = this.accountName.trim();
    if (!this.userService.currentUser()) {
      this.errorMessage = 'Sign in before creating an account.';
      return;
    }
    if (!name) {
      this.errorMessage = 'Enter an account name.';
      return;
    }

    this.userService.createAccount(name);
    void this.router.navigateByUrl('/profiles/new');
  }
}
