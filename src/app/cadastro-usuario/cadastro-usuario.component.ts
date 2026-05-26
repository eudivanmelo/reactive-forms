import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import {
  cpfFormatValidator,
  passwordStrengthValidator,
  passwordsMatchValidator,
} from '../validators/form-validators';

type PerfilUsuario = 'Aluno' | 'Professor' | 'Administrador';

interface UserSubmission {
  nomeCompleto: string;
  cpf: string;
  email: string;
  dataNascimento: string;
  perfil: PerfilUsuario | '';
}

@Component({
  selector: 'app-cadastro-usuario',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './cadastro-usuario.component.html',
  styleUrl: './cadastro-usuario.component.scss',
})
export class CadastroUsuarioComponent {
  protected readonly perfis: PerfilUsuario[] = ['Aluno', 'Professor', 'Administrador'];
  protected readonly submittedUser = signal<UserSubmission | null>(null);

  private readonly fb = inject(FormBuilder).nonNullable;

  protected readonly form = this.fb.group(
    {
      nomeCompleto: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(100)]],
      cpf: ['', [Validators.required, cpfFormatValidator]],
      email: ['', [Validators.required, Validators.email]],
      dataNascimento: ['', [Validators.required]],
      senha: ['', [Validators.required, Validators.minLength(8), passwordStrengthValidator]],
      confirmarSenha: ['', [Validators.required]],
      perfil: ['', [Validators.required]],
    },
    { validators: passwordsMatchValidator },
  );

  protected submit(): void {
    this.form.markAllAsTouched();

    if (this.form.invalid) {
      return;
    }

    const { senha, confirmarSenha, ...submission } = this.form.getRawValue();

    this.submittedUser.set(submission as UserSubmission);

    this.form.reset({
      nomeCompleto: '',
      cpf: '',
      email: '',
      dataNascimento: '',
      senha: '',
      confirmarSenha: '',
      perfil: '',
    });
  }
}
