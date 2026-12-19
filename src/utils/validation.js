/*اضافه کردن اعتبارسنجی داده‌های 
Local Storage.
*/
export const isValidTransaction = (transaction) => {
  if (
    !transaction ||
    typeof transaction !== 'object' ||
    Array.isArray(transaction)
  ) {
    return false;
  }
  if (
    typeof transaction.date !== 'string' ||
    !transaction.date ||
    !transaction.id||
    typeof transaction.description !== 'string' ||
    !transaction.description.trim() ||
    !transaction.amount ||
    !transaction.type
  ) {
    return false;
  }
  if (
    !Number.isInteger(Number(transaction.amount)) ||
    Number(transaction.amount) <= 0
  ) {
    return false;
  }
  if (!['income', 'expense'].includes(transaction.type)) {
    return false;
  }
  const parts = transaction.date.split('/');
  if (
    parts.length !== 3 ||
    !/^[0-9]{4}\/[0-9]{1,2}\/[0-9]{1,2}$/.test(transaction.date)
  ) {
    return false;
  }
  const month = Number(parts[1]);
  const day = Number(parts[2]);
  if (month < 1 || month > 12 || day < 1 || day > 31) {
    return false;
  }
  return true;
};
