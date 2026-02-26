import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.css']
})
export class FooterComponent {
  navLinks = [
    { route: '/mochi',    label: 'Mochi & Daifuku',       emoji: '🍡' },
    { route: '/dorayaki', label: 'Dorayaki',               emoji: '🥞' },
    { route: '/taiyaki',  label: 'Taiyaki',                emoji: '🐟' },
    { route: '/wagashi',  label: 'Wagashi de Temporada',   emoji: '🌸' },
  ];
  year = new Date().getFullYear();
}
