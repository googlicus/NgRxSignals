import { patchState, signalStore, withComputed, withMethods, withState } from '@ngrx/signals';
import { Book } from './book';
import { computed } from '@angular/core';

// The BookSearchStore instance will contain the following properties:
// books: Signal<Book[]>
// isLoading: Signal<boolean>
// filter: DeepSignal<{ query: string; order: 'asc' | 'desc' }>
// filter.query: Signal<string>
// filter.order: Signal<'asc' | 'desc'>

type BookSearchState = {
    books: Book[];
    isLoading: boolean;
    filter: { query: string; order: 'asc' | 'desc' };
};

// As state slice
const initialState: BookSearchState = {
    books: [],
    isLoading: false,
    filter: {query: '', order: 'asc'},
};

// As injectable service
export const BookSearchStore = signalStore(
    // Providing `BookSearchStore` at the root level.
    // { providedIn: 'root' },
    // По дефолту стейт сторе защищен от доступа прямого, но можно снять так
    // {protectedState: false},
    withState(initialState),
    // так же можно передавать туда state factory как параметр
    // const BOOK_SEARCH_STATE = new InjectionToken<BookSearchState>(
    //   'BookSearchState',
    //   { factory: () => initialState }
    // );
    //
    // const BookSearchStore = signalStore(
    //   withState(() => inject(BOOK_SEARCH_STATE))
    // );
    withComputed(({books, filter}) => ({
        booksCount: computed(() => books().length),
        sortedBooks: () => {
            const direction = filter.order() === 'asc' ? 1 : -1;

            return books().sort((a, b) =>
                direction * a.title.localeCompare(b.title)
            );
        },
    })),
    // 👇 Accessing a store instance with previously defined state signals,
    // properties, and methods.
    withMethods((store) => ({
        updateQuery(query: string): void {
            // 👇 Updating state using the `patchState` function.
            patchState(store, (state) => ({filter: {...state.filter, query}}));
        }
    }))
);
