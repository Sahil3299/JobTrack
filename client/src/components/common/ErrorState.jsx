export default function ErrorState({ message = 'Something went wrong.', retry }) {
  return <div className="error-state" role="alert"><p>{message}</p>{retry && <button className="button button-secondary" onClick={retry}>Try again</button>}</div>
}
