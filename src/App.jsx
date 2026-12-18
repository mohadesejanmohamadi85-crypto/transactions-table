import { Navigate, Route, Routes } from 'react-router';
import Dashboard from './pages/dashboard/Dashboard';
import Expenses from './pages/expenses/expenses';
import NotFound from './pages/notfound/NotFound';
import Layout from './components/Layout/Layout';
const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
      <Route index element={<Navigate to="/expenses" />}></Route>
        <Route path="/dashboard" element={<Dashboard />}></Route>
        <Route  path="/expenses" element={<Expenses />} ></Route>
        <Route path="*" element={<NotFound />}></Route>
      </Route>
    </Routes>
  );
};
export default App;
