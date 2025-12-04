import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { GamesService } from '../services/games.service';
import { UsersService } from '../services/users.service';
import { NavbarService } from '../services/navbar.service';

@Component({
  selector: 'app-game',
  templateUrl: './game.component.html',
  styleUrls: ['./game.component.css']
})
export class GameComponent implements OnInit {

  constructor(
    public userser: UsersService,
    private router: Router,
    private route: ActivatedRoute,
    public gameser: GamesService,
    private navbarser: NavbarService
  ) {}

  game: any;
  id: number | null = null;
  btn: string = 'add to cart';
  buyed = false;

  ngOnInit() {
    this.navbarser.focus = 0;

    // Récupération de l'id depuis l'URL
    const paramId = this.route.snapshot.paramMap.get('id');
    this.id = paramId ? Number(paramId) : null;

    if (this.id === null) {
      this.router.navigate(['/not-found']);
      return;
    }

    const i = this.gameser.games.findIndex(game => game.id === this.id);
    if (i < 0) {
      this.router.navigate(['/not-found']);
      return;
    }

    this.game = this.gameser.games[i];

    // Déterminer si le jeu est dans le panier
    const exist = this.userser.user1?.cart?.includes(this.id);
    this.btn = exist ? 'added' : 'add to cart';

    // Déterminer si le jeu est déjà acheté
    this.buyed = this.userser.user1?.games?.includes(this.id) ?? false;
  }

  addtocart(id: number) {
    if (!this.userser.user1) return;

    const exist = this.userser.user1.cart.includes(id);

    if (!exist) {
      this.btn = 'added';
      this.userser.user1.cart.push(id);
    } else {
      this.btn = 'add to cart';
      const index = this.userser.user1.cart.indexOf(id);
      this.userser.user1.cart.splice(index, 1);
    }

    const j = this.userser.users.findIndex(user => user.id === this.userser.user1.id);
    if (j !== -1) this.userser.users[j] = this.userser.user1;
  }
}
