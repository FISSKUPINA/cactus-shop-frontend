import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { AuthService } from '../../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, TranslateModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  private auth = inject(AuthService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  model = { email: '', password: '' };
  errorKey = '';
  loading = false;
  justRegistered = false;

  constructor() {
    this.justRegistered = this.route.snapshot.queryParamMap.get('registered') === '1';
  }

  submit(): void {
    this.errorKey = '';
    this.loading = true;

    this.auth.login(this.model.email, this.model.password).subscribe(res => {
      this.loading = false;
      if (res.success) {
        this.router.navigate(['/products']);
      } else {
        this.errorKey = res.message ?? 'AUTH.LOGIN_FAILED';
      }
    });
  }
}