import { Component, inject } from '@angular/core';
import { ReconocimientosService } from '../../core/services/reconocimientos.service';

@Component({
  selector: 'app-ranking',
  template: `
    <h1 class="text-2xl font-bold">Ranking</h1>
    <p class="text-gris">Compañeros con más reconocimientos recibidos.</p>

    @if (servicio.ranking().length) {
      <ol class="mt-5 grid max-w-2xl gap-2">
        @for (p of servicio.ranking(); track p.nombre; let i = $index) {
          <li class="flex items-center gap-4 rounded-xl border border-linea bg-white px-5 py-3 shadow-sm">
            <span
              class="grid size-9 place-items-center rounded-full font-bold"
              [class]="i === 0 ? 'bg-lima text-slate-900' : i < 3 ? 'bg-cian-suave text-cian-texto' : 'bg-fondo text-gris'"
            >{{ i + 1 }}</span>
            <span class="flex-1 font-semibold">{{ p.nombre }}</span>
            <span class="text-sm text-gris"><b class="text-lg text-tinta">{{ p.total }}</b> {{ p.total === 1 ? 'reconocimiento' : 'reconocimientos' }}</span>
          </li>
        }
      </ol>
    } @else {
      <p class="mt-5 rounded-xl border border-dashed border-linea bg-white p-8 text-center text-gris">Aún no hay reconocimientos.</p>
    }
  `,
})
export class Ranking {
  protected readonly servicio = inject(ReconocimientosService);
}
