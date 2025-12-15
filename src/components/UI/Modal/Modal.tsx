import BackDrop from "../BackDrop/BackDrop.tsx";

interface Props extends React.PropsWithChildren {
  show: boolean;
  title?: string;
  closeModal?: () => void;
}

const Modal: React.FC<Props> = ({title , show = false, children, closeModal}) => {
  return (
    <>
      <BackDrop show={show} closeModal={closeModal}/>
      <div
        className={"modal show"}
        style={
          {
            display: show ? "block" : "none",
            width: "500px",
            height: "300px",
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            overflow: "hidden",
          }
        }
      >
        <div className="modal-dialog">
          <div className="modal-content p-3">
            <div className="modal-header d-flex align-items-center justify-content-between">
              <h1 className={"modal-title fs-5 text-center"}>{title}</h1>
              <button className={"btn btn-close"} type={"button"} onClick={closeModal}></button>
            </div>
            <div className="modal-body">
              {children}
            </div>
          </div>
        </div>
      </div>

    </>
  );
};

export default Modal;