import { Component, computed, inject } from '@angular/core';
import { I18nService } from '../../services/i18n.service';
import { CountDirective, RevealDirective } from '../../shared/motion.directives';

@Component({
  selector: 'app-proof',
  imports: [CountDirective, RevealDirective],
  template: `
    <section class="proof-band" [attr.aria-label]="c().proofHeading">
      <div class="ed-container">
        <h2 appReveal>{{ c().proofHeading }}</h2>
        <ul>
          @for (item of figures(); track item.label) {
            <li appReveal>
              <strong [attr.aria-label]="item.value"
                ><span aria-hidden="true" [appCount]="item.value">{{ item.value }}</span></strong
              >
              <p>{{ item.label }}</p>
              <small>{{ item.organization }}</small>
            </li>
          }
        </ul>
      </div>
    </section>
  `,
  styles: `
    .proof-band {
      background: var(--night);
      color: var(--paper);
      padding-block: clamp(3.5rem, 7vw, 6rem);
    }

    h2 {
      color: var(--paper);
      font-size: clamp(2rem, 4.4vw, 4rem);
      letter-spacing: -0.045em;
      line-height: 1;
      margin-bottom: clamp(2rem, 4vw, 3.5rem);
    }

    ul {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 2.5rem 1.25rem;
      list-style: none;
      margin: 0;
      padding: 0;
    }

    li {
      display: flex;
      flex-direction: column;
      gap: 0.6rem;
      border-top: 2px solid var(--accent);
      padding-top: 1rem;
    }

    li:nth-child(2) {
      transition-delay: 80ms;
    }

    li:nth-child(3) {
      transition-delay: 160ms;
    }

    li:nth-child(4) {
      transition-delay: 240ms;
    }

    strong {
      font-family: var(--font-display);
      font-size: clamp(3.25rem, 7vw, 6.5rem);
      line-height: 0.9;
      letter-spacing: -0.06em;
      color: var(--gold);
      font-variant-numeric: tabular-nums;
    }

    p {
      font-size: 0.9375rem;
      line-height: 1.35;
      max-width: 15rem;
    }

    small {
      margin-top: auto;
      font-size: 0.75rem;
      opacity: 0.7;
    }

    @media (min-width: 1000px) {
      ul {
        grid-template-columns: repeat(5, 1fr);
      }
    }
  `
})
export class ProofComponent {
  readonly c = inject(I18nService).content;
  readonly figures = computed(() =>
    this.c().about.experience.flatMap((job) =>
      (job.results ?? []).map((result) => ({ ...result, organization: job.organization }))
    )
  );
}
