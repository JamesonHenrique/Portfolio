import { Component, inject } from '@angular/core';
import { I18nService } from '../../services/i18n.service';
import { RevealDirective } from '../../shared/motion.directives';

@Component({
  selector: 'app-about',
  imports: [RevealDirective],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss'
})
export class AboutComponent {
  readonly c = inject(I18nService).content;
}
