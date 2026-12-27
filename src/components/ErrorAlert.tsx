interface ErrorAlertProps {
  message: string;
  onRetry?: () => void;
}

export function ErrorAlert({ message, onRetry }: ErrorAlertProps) {
  return (
    <div className="error-message">
      <p>{message}</p>
      {onRetry ? (
        <button type="button" className="btn btn-outline-primary" onClick={() => onRetry()}>
          Повторить
        </button>
      ) : null}
    </div>
  );
}
