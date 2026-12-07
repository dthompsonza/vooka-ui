import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { UserService } from '../../user.service';

@Component({
  imports: [MatButtonModule],
  selector: 'app-pricing-page',
  styleUrl: './pricing.scss',
  templateUrl: './pricing.html',
})
export class PricingPage {
  protected registerOpen = false;

  constructor(
    private readonly router: Router,
    protected readonly userService: UserService,
  ) {}

  protected joinFree(): void {
    if (this.userService.currentUser()) {
      void this.router.navigateByUrl('/');
      return;
    }

    this.registerOpen = true;
  }

  protected closeRegister(): void {
    this.registerOpen = false;
  }

  protected continueWithGoogle(): void {
    this.userService.signIn();
    this.registerOpen = false;
    void this.router.navigateByUrl('/create-account');
  }
}
