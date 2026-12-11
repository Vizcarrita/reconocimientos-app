// Clases Tailwind escritas completas para que el escáner de Tailwind las detecte
export const CATEGORIAS = [
  { id: 'seguridad', nombre: 'Seguridad primero', emoji: '🦺', clases: 'bg-orange-100 text-orange-800' },
  { id: 'equipo', nombre: 'Trabajo en equipo', emoji: '🤝', clases: 'bg-cian-suave text-cian-texto' },
  { id: 'excelencia', nombre: 'Excelencia', emoji: '⭐', clases: 'bg-yellow-100 text-yellow-800' },
  { id: 'innovacion', nombre: 'Innovación', emoji: '💡', clases: 'bg-violet-100 text-violet-800' },
  { id: 'cliente', nombre: 'Foco en el cliente', emoji: '🎯', clases: 'bg-emerald-100 text-emerald-800' },
] as const;

export type Categoria = (typeof CATEGORIAS)[number];
export type CategoriaId = Categoria['id'];

export interface Reconocimiento {
  id: string;
  de: string;
  para: string;
  categoria: CategoriaId;
  mensaje: string;
  fecha: string; // formato ISO 8601 (fecha y hora)
}
