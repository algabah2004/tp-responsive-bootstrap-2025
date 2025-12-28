import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Entete } from "./entete/entete";
import { Contact } from "./contact/contact";
import { Competence } from "./competence/competence";
import { Langues } from "./langues/langues";
import { Experience } from "./experience/experience";
import { Formation } from "./formation/formation";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Entete, Contact, Competence, Langues, Experience, Formation],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('cv_boostrap');
}
