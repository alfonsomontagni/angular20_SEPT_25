import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MatList, MatListItem } from '@angular/material/list';
@Component({
  selector: 'app-navbar',
  imports: [RouterLink, MatListItem, MatList, RouterLinkActive],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {

}
