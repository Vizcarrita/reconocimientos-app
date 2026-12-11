import { NgTemplateOutlet } from '@angular/common';
import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-layout',
  imports: [NgTemplateOutlet, RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './layout.html',
  host: { class: 'block min-h-screen', '(document:keydown.escape)': 'menuAbierto.set(false)' },
})
export class Layout {
  protected readonly menuAbierto = signal(false);

  protected readonly items = [
    { texto: 'Muro', icono: 'M3 11 12 4l9 7v9h-6v-6H9v6H3z', ruta: '/inicio' },
    { texto: 'Reconocer', icono: 'M12 21s-8-5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6-8 11-8 11z', ruta: '/reconocer' },
    { texto: 'Ranking', icono: 'M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4', ruta: '/ranking' },
  ];
}
