import { Component, OnInit } from '@angular/core';
import { UsersService } from '../services/users.service';
import { GamesService } from '../services/games.service';
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';
import { NavbarService } from '../services/navbar.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  faicon = faMagnifyingGlass;
  cartbtn: string[] = [];
  soe = "";
  Games: any[] = [];

  constructor(
    public userser: UsersService,
    public gameser: GamesService,
    private navbarser: NavbarService
  ) { }

  ngOnInit(): void {
    this.navbarser.focus = 1;

    // Crée un utilisateur "guest" si aucun n'est connecté
    if (!this.userser.user1) {
      this.userser.user1 = { id: 0, cart: [], games: [] };
    }

    // Charger tous les jeux disponibles
    this.loadGames();
  }

  // Ajouter ou retirer un jeu du panier
  addtocart(id: number, i: number) {
    const exist = this.userser.user1.cart.includes(id);
    if (!exist) {
      this.cartbtn[i] = "added";
      this.userser.user1.cart.push(id);
      this._updateUser();
    } else {
      this.cartbtn[i] = "add to cart";
      const index = this.userser.user1.cart.indexOf(id);
      this.userser.user1.cart.splice(index, 1);
      this._updateUser();
    }
  }

  // Rechercher les jeux selon le texte saisi
  search() {
    this.loadGames(this.soe);
  }

  // Charger les jeux avec filtre optionnel
  private loadGames(filter: string = "") {
    this.Games = [];
    this.cartbtn = [];

    this.gameser.games.forEach((game: any) => {
      if (!this.userser.user1.games.includes(game.id)) {
        const match = game.name.toUpperCase().includes(filter.toUpperCase()) ||
                      game.description.toUpperCase().includes(filter.toUpperCase()) ||
                      game.type.toUpperCase().includes(filter.toUpperCase());
        if (!filter || match) {
          this.Games.push(game);
          const exist = this.userser.user1.cart.includes(game.id);
          this.cartbtn.push(exist ? "added" : "add to cart");
        }
      }
    });
  }

  // Mettre à jour l'utilisateur dans la liste globale
  private _updateUser() {
    const j = this.userser.users.findIndex(user => user.id === this.userser.user1.id);
    if (j !== -1) {
      this.userser.users[j] = this.userser.user1;
    } else {
      this.userser.users.push(this.userser.user1);
    }
  }
}
