// Rete di sicurezza: un errore in una schermata non deve mai lasciare lo schermo bianco.
import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
  /** "Torna a Oggi": la schermata Oggi (ed eventualmente l'uscita dalla modalità allenamento). */
  onHome: () => void;
  /** Fuori da <main> (modalità allenamento, radice): il messaggio porta con sé i margini della pagina. */
  standalone?: boolean;
}

export class ErrorBoundary extends Component<Props, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    // solo il messaggio e i primi componenti: mai i dati dell'utente
    console.error('schermata in errore:', error.message, info.componentStack?.split('\n').slice(0, 4).join(' '));
  }

  private retry = () => this.setState({ failed: false });

  private home = () => {
    this.props.onHome();
    this.setState({ failed: false });
  };

  render() {
    if (!this.state.failed) return this.props.children;
    const box = (
      <div className="card error-screen" role="alert">
        <h2>Qualcosa è andato storto</h2>
        <p className="muted">I tuoi dati sono al sicuro. Puoi riprovare o tornare alla schermata Oggi.</p>
        <div className="row" style={{ gap: 8, marginTop: 12 }}>
          <button type="button" className="btn primary" onClick={this.retry}>
            Riprova
          </button>
          <button type="button" className="btn" onClick={this.home}>
            Torna a Oggi
          </button>
        </div>
      </div>
    );
    return this.props.standalone ? <main>{box}</main> : box;
  }
}
