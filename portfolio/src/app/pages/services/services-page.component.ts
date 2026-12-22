import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { SERVICES_EN, SERVICES_PT, ServicesContent } from '../../content/services';
import { SeoService } from '../../services/seo.service';

@Component({
  selector: 'app-services-page',
  imports: [RouterLink, FormsModule],
  templateUrl: './services-page.component.html',
  styleUrl: './services-page.component.scss'
})
export class ServicesPageComponent {
  readonly c: ServicesContent;

  readonly name = signal('');
  readonly email = signal('');
  readonly serviceId = signal('diagnostico-web');
  readonly objective = signal('');
  readonly consent = signal(false);
  readonly error = signal<string | null>(null);
  readonly status = signal<string | null>(null);
  readonly copied = signal(false);

  constructor() {
    const lang = inject(ActivatedRoute).snapshot.data['lang'] as 'pt' | 'en';
    this.c = lang === 'en' ? SERVICES_EN : SERVICES_PT;

    inject(SeoService).update({
      title: this.c.meta.title,
      description: this.c.meta.description,
      path: this.c.path,
      htmlLang: this.c.htmlLang,
      ogLocale: this.c.ogLocale,
      alternates: {
        pt: SERVICES_PT.path,
        en: SERVICES_EN.path
      }
    });
  }

  selectService(id: string) {
    this.serviceId.set(id);
    this.error.set(null);
    this.status.set(null);
    if (typeof document !== 'undefined') {
      document.getElementById('orcamento')?.scrollIntoView({ behavior: 'smooth' });
    }
  }

  private buildBrief(): { subject: string; body: string } | null {
    const name = this.name().trim();
    const email = this.email().trim();
    const objective = this.objective().trim();
    if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || objective.length < 8) {
      this.error.set(this.c.form.errorMissing);
      this.status.set(null);
      return null;
    }
    if (!this.consent()) {
      this.error.set(this.c.form.errorConsent);
      this.status.set(null);
      return null;
    }
    this.error.set(null);
    const offer = this.c.offers.find((o) => o.id === this.serviceId());
    const serviceTitle = offer ? offer.title : this.serviceId();
    const subject = `[Orçamento] ${serviceTitle} — ${name}`;
    const body = [
      `${this.c.lang === 'en' ? 'Name' : 'Nome'}: ${name}`,
      `${this.c.lang === 'en' ? 'Reply email' : 'E-mail de retorno'}: ${email}`,
      `${this.c.lang === 'en' ? 'Service' : 'Serviço'}: ${serviceTitle}`,
      '',
      `${this.c.lang === 'en' ? 'Goal / context' : 'Objetivo / contexto'}:`,
      objective,
      '',
      this.c.lang === 'en'
        ? 'Opt-in: authorized to reply solely to this quote request.'
        : 'Opt-in: autorizado responder exclusivamente a esta solicitação de orçamento.'
    ].join('\n');
    return { subject, body };
  }

  openMailto(event: Event) {
    event.preventDefault();
    const brief = this.buildBrief();
    if (!brief) return;
    const href = `mailto:${this.c.form.directEmail}?subject=${encodeURIComponent(brief.subject)}&body=${encodeURIComponent(brief.body)}`;
    this.status.set(this.c.form.mailtoReady);
    if (typeof window !== 'undefined') {
      window.location.href = href;
    }
  }

  async copyBrief() {
    const brief = this.buildBrief();
    if (!brief) return;
    const text = `${brief.subject}\n\n${brief.body}`;
    try {
      await navigator.clipboard.writeText(text);
      this.copied.set(true);
      this.status.set(this.c.form.copiedBrief);
      window.setTimeout(() => this.copied.set(false), 2400);
    } catch {
      this.status.set(this.c.form.mailtoReady);
    }
  }
}
