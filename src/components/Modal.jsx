import './Modal.css';
import AddTransactionForm from './AddTransactionForm';
const Modal = ({ addTransaction, handleModal }) => {
  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="close-icon">
          <img src="./imgs/Line 1.png" alt="آیکون خط" className="line-icon" />
          <h2 className="form-title">افزودن تراکنش</h2>
          <img
            src="./imgs/Vector.png"
            alt="آیکون ضربدر"
            className="close-icon-modal"
            onClick={() => handleModal(false)}
          />
        </div>
        <AddTransactionForm
          addTransaction={addTransaction}
          handleModal={handleModal}
        />
      </div>
    </div>
  );
};
export default Modal;
