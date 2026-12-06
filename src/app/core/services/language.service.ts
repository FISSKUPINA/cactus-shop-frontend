import { Injectable, inject } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private translate = inject(TranslateService);
  private readonly STORAGE_KEY = 'lang';

  init(): void {
    const saved = localStorage.getItem(this.STORAGE_KEY);
    const lang = saved ?? 'sl';
    this.translate.use(lang);
  }

  setLanguage(lang: 'sl' | 'en'): void {
    this.translate.use(lang);
    localStorage.setItem(this.STORAGE_KEY, lang);
  }

  getCurrent(): string {
    return this.translate.currentLang ?? 'sl';
  }
}