import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dorayaki',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dorayaki.component.html',
  styleUrls: ['./dorayaki.component.css']
})
export class DorayakiComponent {
  ingredientes = [
    'Harina de trigo tamizada tres veces',
    'Huevos camperos batidos a mano',
    'Miel de acacia japonesa',
    'Pasta anko elaborada en tienda',
    'Bicarbonato y mirin para el esponjado',
  ];
}
