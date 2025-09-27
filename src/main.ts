import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { BookSearch } from './app/book-search/book-search';

bootstrapApplication(BookSearch, appConfig)
  .catch((err) => console.error(err));
