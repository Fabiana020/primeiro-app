import { Component } from '@angular/core';
import { ExibeMensagem } from './exibe-mensagem/exibe-mensagem';

@Component({
  selector: 'app-root',
  imports: [ExibeMensagem],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}