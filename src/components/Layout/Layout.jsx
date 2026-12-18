/*این کامبوننت برای هدر مشترک و برای نمایش صفحات زیر هدر مشترک*/
import Header from '../../pages/header/Header';
import { Outlet } from 'react-router';
const Layout = () => {
  return (
    <>
      <Header />
      <Outlet />
    </>
  );
};
export default Layout;
