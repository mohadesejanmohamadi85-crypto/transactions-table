import { Navigate, Route, Routes } from 'react-router';
import Dashboard from './pages/dashboard/Dashboard';
import Expenses from './pages/expenses/expenses';
import NotFound from './pages/notfound/NotFound';
import Layout from './components/Layout/Layout';
import { TransactionProvider } from './context/TransactionContext.jsx';
const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Navigate to="/expenses" />}></Route>
        <Route path="/dashboard" element={<TransactionProvider><Dashboard /></TransactionProvider>}></Route>
        <Route
          path="/expenses"
          element={
            <TransactionProvider>
              <Expenses />
            </TransactionProvider>
          }
        ></Route>
        <Route path="*" element={<NotFound />}></Route>
      </Route>
    </Routes>
  );
};
export default App;
