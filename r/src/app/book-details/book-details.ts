// book-details.component.ts
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';

interface Book {
  id: number;
  title: string;
  author: string;
  description: string;
}

@Component({
  selector: 'app-book-details',
  imports: [CommonModule],
  template: `
    <div *ngIf="book">
      <h2>{{ book?.title }}</h2>
      <p><strong>Autor:</strong> {{ book?.author }}</p>
      <p>{{ book?.description }}</p>
    </div>
    <div *ngIf="!book">
      <p>Książka nie znaleziona</p>
    </div>
  `,
})
export class BookDetails implements OnInit {
  book?: Book;

  books: Book[] = [
    { id: 1, title: 'W pustyni i w puszczy', author: 'Sienkiewicz', description: 'Opis książki 1' },
    { id: 2, title: 'Harry Potter', author: 'J.K. Rowling', description: 'Opis książki 2' },
    { id: 3, title: 'Pan Tadeusz', author: 'Mickiewicz', description: 'Opis książki 3' },
  ];

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.book = this.books.find((b) => b.id === id);
  }
}
