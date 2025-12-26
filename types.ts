
export enum AppView {
  DASHBOARD = 'DASHBOARD',
  BUILDER = 'BUILDER',
  ARCHITECTURE = 'ARCHITECTURE',
  DEBUGGER = 'DEBUGGER',
  ASSETS = 'ASSETS',
  CONFIG = 'CONFIG',
  TESTFLIGHT = 'TESTFLIGHT',
  REMOTE_LIVE = 'REMOTE_LIVE',
  SETTINGS = 'SETTINGS'
}

export interface GeneratedCode {
  filename: string;
  language: string;
  code: string;
  explanation: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: number;
}

export interface ProjectState {
  name: string;
  slug: string;
  scheme: string;
  description: string;
  features: string[];
  techStack: string[];
}
