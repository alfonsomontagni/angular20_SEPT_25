import { Component, signal } from '@angular/core';
import {  RouterOutlet } from '@angular/router';
import { NavbarComponent } from './testing20/core/navbar/navbar.component';
import { MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MatSidenavContainer, MatSidenavModule } from '@angular/material/sidenav';
@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    NavbarComponent,
    MatSidenavModule, MatIcon, MatIconButton
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('seabook');
}
