import { Routes } from '@angular/router';

import { MigrationLandingPage } from './migration-landing.page';

export const routes: Routes = [
  {
    path: '',
    component: MigrationLandingPage
  },
  {
    path: '**',
    redirectTo: ''
  }
];