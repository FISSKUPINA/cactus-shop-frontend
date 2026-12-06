import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { AuthService } from '../../../../core/services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, TranslateModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss'
})
export class RegisterComponent {
  private auth = inject(AuthService);
  private router = inject(Router);

  model = {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    password: '',
    passwordConfirm: ''
  };

  errorKey = '';
  loading = false;

  submit(): void {
    this.errorKey = '';

    if (this.model.password !== this.model.passwordConfirm) {
      this.errorKey = 'AUTH.PASSWORDS_MISMATCH';
      return;
    }

    if (this.model.password.length < 8) {
      this.errorKey = 'AUTH.PASSWORD_TOO_SHORT';
      return;
    }

    this.loading = true;
    const { passwordConfirm, ...payload } = this.model;

    this.auth.register(payload).subscribe(res => {
      this.loading = false;
      if (res.success) {
        this.router.navigate(['/login'], { queryParams: { registered: '1' } });
      } else {
        this.errorKey = res.message ?? 'AUTH.REGISTER_FAILED';
      }
    });
  }
}