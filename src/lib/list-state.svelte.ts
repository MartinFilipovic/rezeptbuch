// Remembers the last overview URL (search, filters, sorting) in the browser, so «Zurück zur
// Übersicht» returns to the same results instead of an unfiltered list.
export const listState = $state({ url: '/' });
