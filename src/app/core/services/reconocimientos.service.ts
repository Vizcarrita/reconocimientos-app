import { isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, computed, inject, signal } from '@angular/core';
import { CATEGORIAS, Reconocimiento } from '../models/reconocimiento';

const CLAVE = 'reconocimientos';

export function calcularRanking(lista: Reconocimiento[]): { nombre: string; total: number }[] {
  const conteo = new Map<string, number>();
  for (const r of lista) conteo.set(r.para, (conteo.get(r.para) ?? 0) + 1);
  return [...conteo].map(([nombre, total]) => ({ nombre, total })).sort((a, b) => b.total - a.total || a.nombre.localeCompare(b.nombre));
}

// pendiente: guarda en localStorage del navegador (no se comparte entre equipos); reemplazar por API cuando exista backend
@Injectable({ providedIn: 'root' })
export class ReconocimientosService {
  private readonly navegador = isPlatformBrowser(inject(PLATFORM_ID));
  readonly lista = signal<Reconocimiento[]>(this.leer());

  readonly ranking = computed(() => calcularRanking(this.lista()));
  readonly personas = computed(() => [...new Set(this.lista().flatMap((r) => [r.de, r.para]))].sort());
  readonly delMes = computed(() => {
    const ahora = new Date();
    return this.lista().filter((r) => {
      const f = new Date(r.fecha);
      return f.getMonth() === ahora.getMonth() && f.getFullYear() === ahora.getFullYear();
    }).length;
  });
  readonly categoriaTop = computed(() => {
    const conteo = CATEGORIAS.map((c) => ({ c, n: this.lista().filter((r) => r.categoria === c.id).length }));
    const top = conteo.sort((a, b) => b.n - a.n)[0];
    return top.n ? top.c : null;
  });

  agregar(datos: Omit<Reconocimiento, 'id' | 'fecha'>): void {
    const nuevo: Reconocimiento = { ...datos, id: crypto.randomUUID(), fecha: new Date().toISOString() };
    this.lista.update((l) => [nuevo, ...l]);
    if (this.navegador) localStorage.setItem(CLAVE, JSON.stringify(this.lista()));
  }

  private leer(): Reconocimiento[] {
    if (!this.navegador) return [];
    try {
      const datos = JSON.parse(localStorage.getItem(CLAVE) ?? '[]');
      return Array.isArray(datos) ? datos : [];
    } catch {
      return []; // datos corruptos: se parte de cero en vez de romper la app
    }
  }
}
