import './App.css'
import Modal from "./components/UI/Modal/Modal.tsx";
import {useState} from "react";
import type {IConfig} from "./types";

const App = () => {
  const [show, setShow] = useState(false);

  const configuration: IConfig[] = [
    {type: 'primary', label: 'Continue', onClick: () => onClose()},
    {type: 'danger', label: 'Close', onClick: () => onClose()},
  ];

  const onClose = () => {
    setShow(prev => !prev);
  }

  return (
    <div className={"container mt-5"}>
      <button
        type={"button"}
        className={"btn btn-primary"}
        onClick={onClose}
      >Call modal
      </button>
      <Modal
        show={show}
        closeModal={onClose}
        title={"Modal title"}
        configuration={configuration}
      >
        <p>this is modal content</p>
      </Modal>
    </div>
  );
}
export default App
