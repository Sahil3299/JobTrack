export default function LoadingState({ label = 'Loading...', fullScreen = false }) {
  return <div className={`loading-state ${fullScreen ? 'loading-fullscreen' : ''}`} role="status"><span className="spinner" />{label}</div>
}
