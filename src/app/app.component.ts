import { Component, OnInit, inject } from '@angular/core';
import { RouterOutlet, RouterLink, Router } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { LanguageService } from './core/services/language.service';
import { AuthService } from './core/services/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, TranslateModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit {
  public languageService = inject(LanguageService);
  public auth = inject(AuthService);
  private router = inject(Router);

  ngOnInit(): void {
    this.languageService.init();
  }

  toggleLanguage(): void {
    const current = this.languageService.getCurrent();
    this.languageService.setLanguage(current === 'sl' ? 'en' : 'sl');
  }

  logout(): void {
    this.auth.logout();
    this.router.navigate(['/products']);
  }
}
