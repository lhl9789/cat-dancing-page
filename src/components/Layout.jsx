import './Layout.css';

export default function Layout({ children }) {
  return (
    <div className="layout">
      <header className="header">
        <h1 className="title">Dancing Cat</h1>
        <p className="subtitle">Click the buttons to control the dance!</p>
      </header>
      <main className="main-content">{children}</main>
      <footer className="footer">
        <p>Press Space to play/pause</p>
      </footer>
    </div>
  );
}
