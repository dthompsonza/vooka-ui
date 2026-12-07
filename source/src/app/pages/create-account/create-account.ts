import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { isMassageCategorySlug, massageCategoryOptions, UserService } from '../../user.service';
import type { MassageCategorySlug } from '../../data/mock-vooka-api';

@Component({
  imports: [MatButtonModule],
  selector: 'app-create-account-page',
  styleUrl: './create-account.scss',
  templateUrl: './create-account.html',
})
export class CreateAccountPage {
  protected accountName: string;
  protected errorMessage = '';
  protected readonly defaultCategory: MassageCategorySlug | null;
  protected readonly defaultCategoryName: string | null;

  constructor(
    protected readonly userService: UserService,
    private readonly router: Router,
    route: ActivatedRoute,
  ) {
    this.accountName = userService.currentUser()?.displayName ?? '';
    const category = route.snapshot.queryParamMap.get('category');
    this.defaultCategory = isMassageCategorySlug(category) ? category : null;
    this.defaultCategoryName =
      massageCategoryOptions.find((option) => option.id === this.defaultCategory)?.name ?? null;
  }

  protected continueWithGoogle(): void {
    const user = this.userService.signIn();
    this.accountName = user.displayName;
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

    this.userService.createAccount(name, this.defaultCategory);
    void this.router.navigateByUrl('/profiles/new');
  }
}
