import './App.css'
import Modal from "./components/UI/Modal/Modal.tsx";
import {useState} from "react";

const App = () => {
  const [show, setShow] = useState(false);

  const onClose = () => {
    setShow(prev => !prev);
  }

  return (
    <div  className={"container mt-5"}>
      <button type={"button"} className={"btn btn-primary"} onClick={onClose}>Call modal</button>
      <Modal
        show={show}
        closeModal={onClose}
        title={"Modal title"}
      >
        <p>this is modal content</p>
      </Modal>
    </div>
  );
}
export default App
