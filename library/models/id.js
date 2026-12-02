let lastId = 0;

/** Унікальний номер товару в кошику. */
export function nextId() {
    lastId += 1;
    return lastId;
}
