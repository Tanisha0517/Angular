import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { HttpserviceService } from '../httpservice.service';

@Component({
  selector: 'app-navabar',
  templateUrl: './navabar.component.html',
  styleUrls: ['./navabar.component.css']
})
export class NavbarComponent {

  form: any = {
    data: {},
    successMessage: '',
    errorMessage: ''
  }

  constructor(private router: Router,
    private httpService: HttpserviceService
  ){}

  isLogin() {

    let check = localStorage.getItem('firstName')

    if (check != null && check != '' && check != undefined) {
      this.form.data.firstName = check;
      this.form.data.roleName = localStorage.getItem('roleName');
      this.form.data.id = localStorage.getItem('id');
      return true;
    }

    return false;

  }

  // logout(){
  //   localStorage.clear();
  //   this.router.navigateByUrl('login')
  // }

  logout() {
  this.httpService.get(
    'http://localhost:8080/Auth/logout',
    (response: any) => {
      if (response.success == true) {
        localStorage.clear();
        console.log('response:', response)

        this.form.successMessage = response.result.message;
  
        
        this.router.navigateByUrl('login?successMessage=' + this.form.successMessage);

      }

    }
  );
}

}