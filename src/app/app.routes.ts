import { Routes } from '@angular/router';
import { PerfilComponent } from './pages/perfil-component/perfil-component';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
    {path:"Perfil", component:PerfilComponent, canActivate:[authGuard]}
];
