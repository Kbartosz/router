import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

interface Book {
  id: number;
  title: string;
  author: string;
  description: string;
}

@Component({
  selector: 'app-books',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <h2>Lista książek</h2>
    <ul>
      <li *ngFor="let book of books">
        <a [routerLink]="['/books', book.id]"> {{ book.title }} - {{ book.author }} </a>
      </li>
    </ul>
  `,
})
export class Books {
  books: Book[] = [
    { id: 1, title: 'W pustyni i w puszczy', author: 'Sienkiewicz', description: 'Opis książki 1' },
    { id: 2, title: 'Harry Potter', author: 'J.K. Rowling', description: 'Opis książki 2' },
    { id: 3, title: 'Pan Tadeusz', author: 'Mickiewicz', description: 'Opis książki 3' },
  ];
}
