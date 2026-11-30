import { Component, OnInit } from '@angular/core';
import { HttpserviceService } from '../httpservice.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-role-list',
  templateUrl: './role-list.component.html',
  
})
export class RoleListComponent {

 form: any = {
    list: [],
    searchParam: {},
    errorMessage: '',
    successMessage: '',
    pageNo: 0,
    ids: []
  }

  constructor(private httpservice: HttpserviceService, private router: Router) { }

  ngOnInit(): void {
    console.log('in role list ngOnInit method');
    this.search();
  }

  next() {
    this.form.pageNo++;
    this.search();
  }

  previous() {
    this.form.pageNo--;
    this.search();
  }

  search() {
    // this.form.errorMessage = ''
    // this.form.successMessage = ''

    this.httpservice.post('http://localhost:8080/Role/search/' + this.form.pageNo, this.form.searchParam, (response: any) => {

      if (response.success == true) {
        this.form.list = response.result.data;
        console.log('role list:', this.form.list)
      } else {
        this.form.errorMessage = 'record not found'
      }

    }) 

  }

  onClickCheckBox(id: any) {
    this.form.ids = id;
    console.log('delete id ==', this.form.ids)
  }

  delete() {
    this.httpservice.get('http://localhost:8080/Role/delete/' + this.form.ids, (response: any) => {
      if (response.success == true) {
        this.form.successMessage = response.result.message
      }
      this.search();
    })
  }

  edit(url: any) {
    this.router.navigateByUrl(url);
  }

  reset() {
    location.reload();
  }

}


