import { Component, OnInit, AfterViewInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NgForm } from '@angular/forms';
import { GamesService } from '../services/games.service';
import { UsersService } from '../services/users.service';
import { NavbarService } from '../services/navbar.service';

@Component({
  selector: 'app-edit-game',
  templateUrl: './edit-game.component.html',
  styleUrls: ['./edit-game.component.css']
})
export class EditGameComponent implements OnInit, AfterViewInit {
  id: any;
  @ViewChild('gameForm') gameForm!: NgForm;

  constructor(
    public gameser: GamesService,
    private route: ActivatedRoute,
    private router: Router,
    private userser: UsersService,
    private navbarser: NavbarService
  ){}

  ngOnInit() {
    this.navbarser.focus = 0;

    // Supprimer la redirection forcée vers login
    // if(localStorage.getItem('idlogin') === null ){
    //   this.router.navigate(['/login']);
    // }

    // Créer un utilisateur temporaire "guest" si nécessaire
    if (!this.userser.user1) {
      this.userser.user1 = { id: 0, cart: [], games: [], admin: false };
    }

    // Optionnel : bloquer certaines actions si pas admin
    // if (!this.userser.user1.admin) {
    //   this.router.navigate(['/not-found']); 
    // }
  }

  ngAfterViewInit() {
    this.id = this.route.snapshot.paramMap.get("id");
    const i = this.gameser.games.findIndex(game => game.id == this.id);
    if (i < 0) {
      this.router.navigate(['/not-found']);
      return;
    }

    const x = {
      name: this.gameser.games[i].name,
      description: this.gameser.games[i].description,
      price: this.gameser.games[i].price,
      type: this.gameser.games[i].type,
      year: this.gameser.games[i].year,
      image: this.gameser.games[i].image,
      key: this.gameser.games[i].key
    };

    setTimeout(() => {
      this.gameForm.setValue(x);
    });
  }

  resetForm() {
    this.gameForm.reset();
  }

  onSumbmit(formvalues: any) {
    formvalues.id = this.id;
    const i = this.gameser.games.findIndex(game => game.id == this.id);
    this.gameser.games[i] = formvalues;
    this.router.navigate(['/dashboard']);
  }

  testname(n: any) {
    const regex = /^[A-Za-z0-9\s'’-]+$/;
    return regex.test(n);
  }

  testprice(p: any): boolean {
    const pricePattern: RegExp = /^\$?\d+(\.\d{1,2})?$/;
    return pricePattern.test(p);
  }

  testn(n: string) {
    const regex = /^[a-zA-Z]{3,20}$/;
    return regex.test(n);
  }

  testkey(value: string): boolean {
    const pattern = /^[0-9A-Za-z]{4}-[0-9A-Za-z]{4}-[0-9A-Za-z]{4}-[0-9A-Za-z]{4}$/;
    return pattern.test(value);
  }

  testyear(year: string) {
    const pattern = /^[0-9]{4}$/;
    return pattern.test(year);
  }

  testImage(imageurl: string): boolean {
    const pattern = /\.(jpeg|jpg|gif|png)$/i;
    return pattern.test(imageurl);
  }
}
