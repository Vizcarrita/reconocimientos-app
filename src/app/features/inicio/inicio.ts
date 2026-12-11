import { DatePipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CATEGORIAS, CategoriaId } from '../../core/models/reconocimiento';
import { ReconocimientosService } from '../../core/services/reconocimientos.service';

@Component({
  selector: 'app-inicio',
  imports: [DatePipe, RouterLink],
  templateUrl: './inicio.html',
})
export class Inicio {
  protected readonly servicio = inject(ReconocimientosService);
  protected readonly categorias = CATEGORIAS;
  protected readonly filtro = signal<CategoriaId | null>(null);
  protected readonly visibles = computed(() => {
    const f = this.filtro();
    return f ? this.servicio.lista().filter((r) => r.categoria === f) : this.servicio.lista();
  });

  protected categoria(id: CategoriaId) {
    return CATEGORIAS.find((c) => c.id === id)!;
  }
}
