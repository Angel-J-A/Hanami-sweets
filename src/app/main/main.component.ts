import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-main',
  standalone: true,
  imports: [RouterOutlet, RouterLink, CommonModule],
  templateUrl: './main.component.html',
  styleUrls: ['./main.component.css']
})
export class MainComponent {
  articles = [
    {
      route: 'mochi',
      title: 'Mochi & Daifuku',
      description: 'Bolitas de arroz glutinoso rellenas de anko, matcha o frutas frescas de temporada.',
      emoji: '🍡',
      tag: 'Clásico'
    },
    {
      route: 'dorayaki',
      title: 'Dorayaki',
      description: 'Dos esponjosas tortitas de miel que abrazan un relleno cremoso de pasta de judía roja.',
      emoji: '🥞',
      tag: 'Favorito'
    },
    {
      route: 'taiyaki',
      title: 'Taiyaki',
      description: 'Dulce con forma de pez dorado, relleno de anko, natilla o chocolate negro.',
      emoji: '🐟',
      tag: 'Signature'
    },
    {
      route: 'wagashi',
      title: 'Wagashi de Temporada',
      description: 'Confitería artesanal japonesa inspirada en las estaciones: flores, hojas y nieve.',
      emoji: '🌸',
      tag: 'Premium'
    }
  ];
}
