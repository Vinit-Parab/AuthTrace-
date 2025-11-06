declare module 'react-qr-scanner' {
  import { Component } from 'react';

  interface QrScannerProps {
    onScan?: (result: { text: string } | null) => void;
    onError?: (error: Error) => void;
    facingMode?: 'user' | 'environment';
    style?: React.CSSProperties;
    delay?: number;
    constraints?: MediaTrackConstraints;
  }

  export default class QrScanner extends Component<QrScannerProps> {}
}
