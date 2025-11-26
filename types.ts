export interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

// Declaration for the global confetti function loaded via CDN
declare global {
  interface Window {
    confetti: any;
  }
}

export interface SurpriseMessage {
  title: string;
  body: string;
}
