import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-taiyaki',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './taiyaki.component.html',
  styleUrls: ['./taiyaki.component.css']
})
export class TaiyakiComponent {
  rellenos = [
    { tipo: 'Anko clásico',       desc: 'Pasta suave de judía azuki', icono: '🍮' },
    { tipo: 'Natilla de matcha',  desc: 'Crema pastelera con té verde ceremonial', icono: '🍵' },
    { tipo: 'Chocolate negro',    desc: 'Ganache 70% cacao Valrhona', icono: '🍫' },
    { tipo: 'Queso crema & fresa',desc: 'Crema suave con mermelada artesanal', icono: '🍓' },
  ];
}
