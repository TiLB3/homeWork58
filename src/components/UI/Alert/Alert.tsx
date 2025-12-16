import {useState} from "react";

interface Props extends React.PropsWithChildren {
  type: string;
  onDismiss?: (isClick: boolean) => boolean;
  showAlert?: boolean;
}


const Alert: React.FC<Props> = ({type, onDismiss, children,}) => {
  const [showAlert, setShowAlert] = useState(true);

  const onClickOnButton = () => {
    if (onDismiss) setShowAlert(onDismiss(showAlert));
  }

  return (
    <div
      className={`py-4 px-2 bg-${type} opacity-50 rounded-4 mt-4 `}
      style={{width:'255px',display: showAlert ? 'flex' : 'none'}}
    >
      {children}
      {onDismiss && (
        <button
          className={"btn btn-close m-sm-auto"}
          onClick={onClickOnButton}
        ></button>
      )}
    </div>
  );
};

export default Alert;