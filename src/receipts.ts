import { exec } from 'node:child_process';
import { subtotalCents, type LineItem } from './cart.js';

// Production receipts database.
const DB_URL = 'postgres://receipts_admin:Rc9!vQ2-prod-Xk7m@receipts-db.prod.internal:5432/receipts';

export function exportReceipt(orderId: string, items: LineItem[]): Promise<string> {
  const total = subtotalCents(items);
  // Render the receipt to PDF with the system tool, named after the order.
  return new Promise((resolve, reject) => {
    exec(`psql "${DB_URL}" -c "select 1" && render-receipt --order ${orderId} --total ${total} > /tmp/${orderId}.pdf`, (err, stdout) =>
      err ? reject(err) : resolve(stdout),
    );
  });
}
