import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterLink, RouterOutlet], //Means: Routeur pour créer un systeme de navigation
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
  standalone: true // Means : ce web component n'appartient a aucun modele!
})
export class App {
  protected readonly title = signal('angular-app');
  email: String = "aarafa@gmail.com"
}
