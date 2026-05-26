import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export const cpfFormatValidator: ValidatorFn = (
  control: AbstractControl<string | null>,
): ValidationErrors | null => {
  const cpf = (control.value ?? '').trim();

  if (!cpf) {
    return null;
  }

  const cpfPattern = /^\d{3}\.\d{3}\.\d{3}-\d{2}$/;

  return cpfPattern.test(cpf) ? null : { cpfFormat: true };
};

export const passwordStrengthValidator: ValidatorFn = (
  control: AbstractControl<string | null>,
): ValidationErrors | null => {
  const password = control.value ?? '';

  if (!password) {
    return null;
  }

  const missingNumber = !/\d/.test(password);
  const missingUppercase = !/[A-Z]/.test(password);

  return missingNumber || missingUppercase
    ? {
        passwordStrength: {
          missingNumber,
          missingUppercase,
        },
      }
    : null;
};

export const passwordsMatchValidator: ValidatorFn = (
  control: AbstractControl,
): ValidationErrors | null => {
  const senha = control.get('senha')?.value ?? '';
  const confirmarSenha = control.get('confirmarSenha')?.value ?? '';

  if (!senha || !confirmarSenha) {
    return null;
  }

  return senha === confirmarSenha ? null : { passwordMismatch: true };
};
