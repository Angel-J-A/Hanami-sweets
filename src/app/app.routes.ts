import { Routes } from '@angular/router';
import { MochiComponent } from './mochi/mochi.component';
import { DorayakiComponent } from './dorayaki/dorayaki.component';
import { TaiyakiComponent } from './taiyaki/taiyaki.component';
import { WagashiComponent } from './wagashi/wagashi.component';

export const routes: Routes = [
  { path: '', redirectTo: 'mochi', pathMatch: 'full' },
  { path: 'mochi',    component: MochiComponent },
  { path: 'dorayaki', component: DorayakiComponent },
  { path: 'taiyaki',  component: TaiyakiComponent },
  { path: 'wagashi',  component: WagashiComponent },
];
