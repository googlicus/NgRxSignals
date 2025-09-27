import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { BookSearchStore } from '../book-search-store';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-book-search',
  imports: [
    JsonPipe
  ],
  templateUrl: './book-search.html',
  styleUrl: './book-search.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [BookSearchStore] // по дефолту signal store не запровайден
})
export class BookSearch {
    readonly store = inject(BookSearchStore);

}
