import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Books } from './books/books';
import { BookDetails } from './book-details/book-details';

export const routes: Routes = [
  { path: '', component: Home }, // use '' for the root path
  { path: 'books', component: Books }, // no leading slash
  { path: 'books/:id', component: BookDetails },
];
