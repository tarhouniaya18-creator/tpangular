import { Component, OnInit } from '@angular/core';
import { UsersService } from '../services/users.service';
import { Router } from '@angular/router';
import { NavbarService } from '../services/navbar.service';

@Component({
  selector: 'app-myprofile',
  templateUrl: './myprofile.component.html',
  styleUrls: ['./myprofile.component.css']
})
export class MyprofileComponent implements OnInit {

  any_message = false;
  type_message = "";
  message = "";
  edit: any = "name";
  Modif: any;
  currpass = "";
  newpass = "";
  repass = "";

  constructor(
    public userser: UsersService,
    private router: Router,
    private navbarser: NavbarService
  ) {}

  ngOnInit() {
    this.navbarser.focus = 0;

    // Vérifier si user1 existe avant de l’utiliser
    if (!this.userser.user1) return;

    this.Modif = {
      firstname: this.userser.user1.firstname,
      lastname: this.userser.user1.lastname,
      email: this.userser.user1.email,
    };
  }

  Editto(r: string) {
    this.edit = r;
    this.any_message = false;
  }

  showMessage(msg: string, type: string, s: number) {
    this.any_message = true;
    this.type_message = type;
    this.message = msg;
    setTimeout(() => {
      this.any_message = false;
    }, s * 1000);
  }

  change() {
    if (!this.userser.user1) return;

    let ok = false;

    switch (this.edit) {
      case "name":
        this.userser.user1.firstname = this.Modif.firstname;
        this.userser.user1.lastname = this.Modif.lastname;
        this.showMessage("Name is changed successfully", "success", 15);
        ok = true;
        break;

      case "email":
        const i = this.userser.users.findIndex(user => user.email == this.Modif.email);
        if (i >= 0) {
          this.showMessage("Email has already been taken", "danger", 15);
          ok = true;
          break;
        }
        this.userser.user1.email = this.Modif.email;
        this.showMessage("Email is changed successfully", "success", 15);
        ok = true;
        break;

      case "password":
        if (this.currpass === this.userser.user1.password) {
          if (this.newpass === this.repass) {
            this.userser.user1.password = this.newpass;
            this.showMessage("Password is changed successfully", "success", 15);
            ok = true;
          }
        } else {
          this.showMessage("Current password is incorrect", "danger", 15);
        }
        break;
    }

    if (ok) {
      const idx = this.userser.users.findIndex(user => user.id == this.userser.user1.id);
      if (idx >= 0) this.userser.users[idx] = this.userser.user1;
    }

    console.log('clicked');
  }

  testn(n: string) {
    const regex = /^[a-zA-Z]{3,20}$/;
    return regex.test(n);
  }

  teste(e: string) {
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return emailRegex.test(e);
  }

  testp(p: string) {
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{8,}$/;
    return passwordRegex.test(p);
  }
}
