import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  projetos: string[] = [];

  adicionarProjeto(nomeProjeto: string, inputElement: HTMLInputElement) {
    if (nomeProjeto.trim() !== '') {
      this.projetos.push(nomeProjeto);
      inputElement.value = '';
  }
}
}