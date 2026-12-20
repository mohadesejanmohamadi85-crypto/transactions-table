import { isValidTransaction } from '../utils/validation';
export const getInitialTransactions = () => {
  try {
    const saved = localStorage.getItem('expenseTrackerData');
    if (!saved) return [];
    const parsedData = JSON.parse(saved);
    if (!Array.isArray(parsedData)) return [];
    return parsedData.filter(isValidTransaction);
  } catch {
    return [];
  }
};
