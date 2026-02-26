import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-mochi',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './mochi.component.html',
  styleUrls: ['./mochi.component.css']
})
export class MochiComponent {
  sabores = [
    { nombre: 'Anko (judía roja)', color: '#9b5b72' },
    { nombre: 'Matcha & sésamo',   color: '#6b9e6b' },
    { nombre: 'Fresa & nata',      color: '#e8a0b0' },
    { nombre: 'Mango & yuzu',      color: '#e8c860' },
    { nombre: 'Taro morado',       color: '#9b8ec4' },
    { nombre: 'Vainilla & sakura', color: '#e8b4c8' },
  ];
}
