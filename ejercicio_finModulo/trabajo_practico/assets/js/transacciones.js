const TRANS_STORAGE_KEY = 'alkeWalletTransactions';

/**
 * Obtiene el historial de transacciones de localStorage.
 * Si no hay historial, devuelve un array vacío.
 * @returns {Array<Object>} El array de transacciones.
 */
function getTransactions() {
    const json = localStorage.getItem(TRANS_STORAGE_KEY);
    try {
        // Devuelve el array de transacciones si existe, o un array vacío si es null
        return json ? JSON.parse(json) : [];
    } catch (e) {
        console.error("Error parsing transactions from localStorage:", e);
        // En caso de error de parseo, inicializa con un array vacío
        return [];
    }
}

/**
 * Guarda una nueva transacción y actualiza el historial en localStorage.
 * La nueva transacción se añade al inicio del historial para que aparezca primero.
 * @param {Object} transaction - El objeto de la nueva transacción.
 */
function saveTransaction(transaction) {
    const transactions = getTransactions();
    // Asigna un ID simple (longitud actual + 1). Se puede mejorar, pero es funcional.
    transaction.id = transactions.length > 0 ? transactions[0].id + 1 : 1;
    
    // Añade la nueva transacción al inicio del array (último movimiento primero)
    transactions.unshift(transaction); 
    
    // Guarda el historial actualizado
    localStorage.setItem(TRANS_STORAGE_KEY, JSON.stringify(transactions));
}