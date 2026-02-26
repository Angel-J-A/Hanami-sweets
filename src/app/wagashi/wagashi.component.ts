import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-wagashi',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './wagashi.component.html',
  styleUrls: ['./wagashi.component.css']
})
export class WagashiComponent {
  temporadas = [
    { estacion: 'Primavera · 春', motivo: 'Flores de cerezo, sakura mochi y nerikiri en forma de pétalo', color: '#e8b4c8' },
    { estacion: 'Verano · 夏',    motivo: 'Yokan de menta, kanten azul y wagashi en forma de ola', color: '#9bc8e8' },
    { estacion: 'Otoño · 秋',     motivo: 'Hojas de arce, chestnut yokan y nerikiri naranja y dorado', color: '#e8a060' },
    { estacion: 'Invierno · 冬',  motivo: 'Nerikiri de nieve, kinton blanco y kuri kinton', color: '#d4cce8' },
  ];
}
