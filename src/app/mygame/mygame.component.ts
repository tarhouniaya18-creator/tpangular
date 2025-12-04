import { Component, OnInit } from '@angular/core';
import { UsersService } from '../services/users.service';
import { GamesService } from '../services/games.service';
import { Router } from '@angular/router';
import { NavbarService } from '../services/navbar.service';

@Component({
  selector: 'app-mygame',
  templateUrl: './mygame.component.html',
  styleUrls: ['./mygame.component.css']
})
export class MygameComponent implements OnInit {

  myGames: any[] = [];

  constructor(
    public userser: UsersService,
    public gameser: GamesService,
    private router: Router,
    private navbarser: NavbarService
  ){}

  ngOnInit() {
    this.navbarser.focus = 3;

    // Vérifier si user1 existe pour éviter les erreurs
    if (!this.userser.user1 || !this.userser.user1.games) return;

    this.userser.user1.games.forEach((id: number) => {
      const i = this.gameser.games.findIndex(game => game.id === id);
      if (i >= 0) {
        this.myGames.push(this.gameser.games[i]);
      }
    });
  }
}
