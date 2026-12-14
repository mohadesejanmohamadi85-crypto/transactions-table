/*این کامبوننت برای هدر مشترک و برای نمایش صفحات زیر هدر مشترک*/
import Header from '../header/Header';
import { Outlet } from 'react-router-dom';
const Layout = () => {
  return (
    <>
      <Header />
      <Outlet />
    </>
  );
};
export default Layout;
