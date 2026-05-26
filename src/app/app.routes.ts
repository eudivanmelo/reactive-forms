import { Routes } from '@angular/router';

export const routes: Routes = [
	{
		path: '',
		pathMatch: 'full',
		redirectTo: 'cadastro-usuario',
	},
	{
		path: 'cadastro-usuario',
		loadComponent: () => import('./cadastro-usuario/cadastro-usuario.component').then((m) => m.CadastroUsuarioComponent),
	},
	{
		path: 'experiencia',
		loadComponent: () => import('./experiencia/experiencia.component').then((m) => m.ExperienciaComponent),
	},
	{
		path: '**',
		redirectTo: 'cadastro-usuario',
	},
];
