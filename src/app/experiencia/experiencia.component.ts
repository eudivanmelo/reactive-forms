import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

type ExperienciaGroup = FormGroup<{
  empresa: FormControl<string>;
  cargo: FormControl<string>;
  anoInicio: FormControl<number | null>;
  anoFim: FormControl<number | null>;
}>;

@Component({
  selector: 'app-experiencia',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './experiencia.component.html',
  styleUrl: './experiencia.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExperienciaComponent {
  private readonly fb = inject(FormBuilder).nonNullable;

  protected readonly form = this.fb.group({
    empresa: ['', [Validators.required]],
    experiencias: this.fb.array<ExperienciaGroup>([this.createExperienciaGroup()]),
  });

  protected readonly totalExperiencias = signal(1);

  protected get experiencias(): FormArray {
    return this.form.controls.experiencias;
  }

  protected experienciaAt(index: number): ExperienciaGroup {
    return this.experiencias.at(index) as ExperienciaGroup;
  }

  protected addExperiencia(): void {
    this.experiencias.push(this.createExperienciaGroup());
    this.totalExperiencias.update((count) => count + 1);
    this.form.updateValueAndValidity();
  }

  protected removeExperiencia(index: number): void {
    if (this.experiencias.length === 1) {
      this.experiencias.at(0).reset();
      this.totalExperiencias.set(1);
      this.form.updateValueAndValidity();
      return;
    }

    this.experiencias.removeAt(index);
    this.totalExperiencias.update((count) => count - 1);
    this.form.updateValueAndValidity();
  }

  protected trackByIndex(index: number): number {
    return index;
  }

  protected submit(): void {
    this.form.markAllAsTouched();
    this.experiencias.controls.forEach((control) => control.markAllAsTouched());

    if (this.form.invalid) {
      return;
    }

    const rawValue = this.form.getRawValue();
    console.log('Currículo enviado', rawValue);
  }

  private createExperienciaGroup(): ExperienciaGroup {
    return new FormGroup({
      empresa: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
      cargo: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
      anoInicio: new FormControl<number | null>(null, {
        validators: [Validators.required, Validators.min(1990)],
      }),
      anoFim: new FormControl<number | null>(null),
    });
  }
}
