import { TestBed } from '@angular/core/testing';
import { Reconocimiento } from '../models/reconocimiento';
import { ReconocimientosService, calcularRanking } from './reconocimientos.service';

const r = (para: string): Reconocimiento => ({ id: para + Math.random(), de: 'X', para, categoria: 'equipo', mensaje: 'Gracias', fecha: '2026-01-01' });

describe('ReconocimientosService', () => {
  beforeEach(() => localStorage.clear());

  it('ordena el ranking por total y luego por nombre', () => {
    expect(calcularRanking([r('Ana'), r('Luis'), r('Luis'), r('Beto')])).toEqual([
      { nombre: 'Luis', total: 2 },
      { nombre: 'Ana', total: 1 },
      { nombre: 'Beto', total: 1 },
    ]);
  });

  it('agrega, guarda y sobrevive a datos corruptos', () => {
    localStorage.setItem('reconocimientos', '{no es json');
    const s = TestBed.inject(ReconocimientosService);
    expect(s.lista()).toEqual([]);
    s.agregar({ de: 'Ana', para: 'Luis', categoria: 'seguridad', mensaje: 'Buen uso de EPP' });
    expect(s.lista().length).toBe(1);
    expect(s.delMes()).toBe(1);
    expect(s.categoriaTop()?.id).toBe('seguridad');
    expect(JSON.parse(localStorage.getItem('reconocimientos')!).length).toBe(1);
  });
});
