import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { WelcomeComponent } from './welcome/welcome.component';
import { LoginComponent } from './login/login.component';
import { SignupComponent } from './signup/signup.component';
import { RoleComponent } from './role/role.component';
import { UserComponent } from './user/user.component';
import { UserlistComponent } from './user/user-list.component';
import { RoleListComponent } from './role/role-list.component';

const routes: Routes = [

  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'welcome'
  },

  {
    path: 'welcome',
    component: WelcomeComponent
  },

  {
    path: 'login',
    component: LoginComponent
  },

  {
  path: 'signup',
  component: SignupComponent
},

{ 
  path: 'role', 
  component: RoleComponent 
},

{
  path: 'user',
  component: UserComponent
},

 {
    path: 'user/:id',
    component: UserComponent
  },

{
    path: 'userlist',
    component: UserlistComponent
},

{
  path: 'Role/:id',
  component: RoleComponent
},

{
    path: 'rolelist',
    component: RoleListComponent
}


];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }