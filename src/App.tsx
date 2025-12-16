import './App.css'
import Modal from "./components/UI/Modal/Modal.tsx";
import {useState} from "react";
import type {IConfig} from "./types";
import Alert from "./components/UI/Alert/Alert.tsx";

const App = () => {
  const [showModal, setShow] = useState<boolean>(false);

  const onCloseModal = () => setShow(prev => !prev);
  const closeAlert = () => ((isClick: boolean) => {
    return !isClick;
  });


  const configuration: IConfig[] = [
    {type: 'primary', label: 'Continue', onClick: () => onCloseModal()},
    {type: 'danger', label: 'Close', onClick: () => onCloseModal()},
  ];

  return (
    <div className={"container mt-5"}>
      <button
        type={"button"}
        className={"btn btn-primary"}
        onClick={onCloseModal}
      >Call modal
      </button>
      <Modal
        show={showModal}
        closeModal={onCloseModal}
        title={"Modal title"}
        configuration={configuration}
      >
        <p>this is modal content</p>
      </Modal>

      <Alert
        type="warning"
        onDismiss={closeAlert}
      >This is a warning type alert</Alert>

      <Alert type="success">This is a success type alert</Alert>
    </div>
  );
}
export default App
