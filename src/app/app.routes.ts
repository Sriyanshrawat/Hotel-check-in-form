import { Routes } from '@angular/router';
import { GuestFormComponent } from './guest-form/guest-form.component';
import { AdminPanelComponent } from './admin-panel/admin-panel.component';

export const routes: Routes = [
  { path: '', component: GuestFormComponent },
  { path: 'admin', component: AdminPanelComponent },
  { path: '**', redirectTo: '' }
];
