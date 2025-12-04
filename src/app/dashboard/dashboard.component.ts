import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { UsersService } from '../services/users.service';
import { NavbarService } from '../services/navbar.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  r = 0;

  constructor(
    private router: Router,
    private userser: UsersService,
    private navbarser: NavbarService
  ){}

  ngOnInit(): void {
    this.navbarser.focus = 2;

    // Supprimer la redirection forcée vers login
    // if(localStorage.getItem('idlogin') === null ){
    //   this.router.navigate(['/login']);
    // }

    // Créer un utilisateur temporaire "guest" si nécessaire
    if (!this.userser.user1) {
      this.userser.user1 = { id: 0, cart: [], games: [], admin: false };
    }

    // Optionnel : restreindre certaines fonctionnalités si pas admin
    // if (!this.userser.user1.admin) {
    //   this.router.navigate(['/not-found']); 
    // }
  }
}
