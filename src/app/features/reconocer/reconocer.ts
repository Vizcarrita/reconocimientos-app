import { Component, inject } from '@angular/core';
import { AbstractControl, NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CATEGORIAS, CategoriaId } from '../../core/models/reconocimiento';
import { ReconocimientosService } from '../../core/services/reconocimientos.service';

const distintos = (g: AbstractControl) =>
  g.value.de.trim() && g.value.de.trim().toLowerCase() === g.value.para.trim().toLowerCase() ? { mismaPersona: true } : null;

@Component({
  selector: 'app-reconocer',
  imports: [ReactiveFormsModule],
  templateUrl: './reconocer.html',
})
export class Reconocer {
  private readonly router = inject(Router);
  protected readonly servicio = inject(ReconocimientosService);
  protected readonly categorias = CATEGORIAS;
  protected readonly form = inject(NonNullableFormBuilder).group(
    {
      de: ['', [Validators.required, Validators.maxLength(60)]],
      para: ['', [Validators.required, Validators.maxLength(60)]],
      categoria: ['' as CategoriaId | '', Validators.required],
      mensaje: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(280)]],
    },
    { validators: distintos },
  );

  protected enviar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const v = this.form.getRawValue();
    this.servicio.agregar({ de: v.de.trim(), para: v.para.trim(), categoria: v.categoria as CategoriaId, mensaje: v.mensaje.trim() });
    this.router.navigate(['/inicio']);
  }
}
