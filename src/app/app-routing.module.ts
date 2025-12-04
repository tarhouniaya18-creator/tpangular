import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { HomeComponent } from './home/home.component';
import { LoginComponent } from './login/login.component';
import { SigninComponent } from './signin/signin.component';
import { AboutComponent } from './about/about.component';
import { CartComponent } from './cart/cart.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { GameslistComponent } from './dashboard/gameslist/gameslist.component';
import { AddGameComponent } from './dashboard/add-game/add-game.component';
import { UsersComponent } from './dashboard/users/users.component';
import { EditGameComponent } from './edit-game/edit-game.component';
import { ModifyUserComponent } from './modify-user/modify-user.component';
import { MyprofileComponent } from './myprofile/myprofile.component';
import { GameComponent } from './game/game.component';
import { BuyComponent } from './buy/buy.component';
import { MygameComponent } from './mygame/mygame.component';
import { NotfoundComponent } from './notfound/notfound.component';

const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full'},

  { path: 'home', component: HomeComponent },
  { path: 'login', component: LoginComponent },
  { path: 'signin', component: SigninComponent },
  { path: 'about', component: AboutComponent },
  { path: 'cart', component: CartComponent },
  { path: 'profile', component: MyprofileComponent },
  { path: 'games', component: GameComponent },
  { path: 'buy', component: BuyComponent },
  { path: 'mygames', component: MygameComponent },

  // Dashboard pages
  { path: 'dashboard', component: DashboardComponent,
    children: [
      { path: 'gameslist', component: GameslistComponent },
      { path: 'addgame', component: AddGameComponent },
      { path: 'users', component: UsersComponent },
      { path: 'editgame/:id', component: EditGameComponent },
      { path: 'modifyuser/:id', component: ModifyUserComponent },
    ]
  },

  { path: '**', component: NotfoundComponent } // page not found
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
