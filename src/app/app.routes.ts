import { Routes } from '@angular/router';
import { HomeComponent } from './component/home/home.component';
import { LoginComponent } from './component/login/login.component';
import { CreateAccountComponent } from './component/create-account/create-account.component';
import { SampleGameComponent } from './component/sample-game/sample-game.component';
import { AboutComponent } from './component/about/about.component';
import { DashboardComponent } from './component/dashboard/dashboard.component';
import { AdminComponent } from './component/admin/admin.component';
import { CreatorComponent } from './component/creator/creator.component';

export const routes: Routes = [
	{ path: '', component: HomeComponent, pathMatch: 'full' },
	{ path: 'login', component: LoginComponent },
	{ path: 'create-account', component: CreateAccountComponent },
	{ path: 'dashboard', component: DashboardComponent },
	{ path: 'admin', component: AdminComponent },
	{ path: 'creator', component: CreatorComponent },
	{ path: 'sample-game', component: SampleGameComponent },
	{ path: 'about', component: AboutComponent },
	{ path: '**', redirectTo: '' }
];
