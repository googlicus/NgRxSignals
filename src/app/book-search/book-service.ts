import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Book } from '../book';

@Injectable({
    providedIn: 'root'
})
export class BookService {

    getAll(): Observable<Array<Book>> {
        return of([{
            title: 'book 2',
            id: 2,
        }, {
            title: 'book 1',
            id: 1,
        },
            {
                title: 'book 3',
                id: 3,
            }])
    }

    getByQuery(query: string): Observable<Book[]> {
        return of([{
            title: 'book 2',
            id: 2,
        }, {
            title: 'book 1',
            id: 1,
        }])
    }
}
