import { Route, Routes } from 'react-router-dom';
import Dashboard from './dashboard/Dashboard';
import Expenses from './expenses/expenses';
import NotFound from './notfound/NotFound';
import Layout from './layout/Layout';
const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route path="/dashboard" element={<Dashboard />}></Route>
        <Route path="/expenses" element={<Expenses />}></Route>
        <Route path="*" element={<NotFound />}></Route>
      </Route>
    </Routes>
  );
};
export default App;
