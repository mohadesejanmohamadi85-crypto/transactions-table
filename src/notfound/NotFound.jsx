/*کامبوننت صفحه 404-
بررای زمانی که کاربر ادرس نامعتبری وارد می کند*/
import './NotFound.css';
const NotFound = () => {
  return (
    <div className="not-found-page">
      <div className="not-found-card">
        <div>
          <img src="./imgs/cat.png" alt="گربه" className="cat-image" />
        </div>
        <div>
          <img src="./imgs/404.png" alt="404" className="error-code-image" />
        </div>
        <div className="error-illustration">
          <img src="./imgs/Error.png" alt="خطا" className="error-image" />
          <img src="./imgs/ball.png" alt="توپ" className="ball-image" />
        </div>
        <p className="not-found-message">صفحه مورد نظر پیدا نشد!</p>
      </div>
    </div>
  );
};
export default NotFound;
