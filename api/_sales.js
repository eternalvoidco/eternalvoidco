// Keep production closed until the owner explicitly opens the physical drop.
// Preview/development preserve sandbox testing unless explicitly closed.
//
// COMMERCE_HELD is the temporary shop hold: cart, checkout, payment, new
// accounts and shipping details stay off, while the collection stays visible.
// Set it to false to hand control back to VOID_SALES_OPEN.
const COMMERCE_HELD = true;

export function salesOpen() {
    if (COMMERCE_HELD) return false;
    const setting = process.env.VOID_SALES_OPEN;
    return setting === 'true' || (process.env.VERCEL_ENV !== 'production' && setting !== 'false');
}
