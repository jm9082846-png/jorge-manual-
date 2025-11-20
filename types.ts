import React from 'react';

export interface SectionData {
  id: string;
  title: string;
  subtitle: string;
  content: React.ReactNode;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}

export enum AppState {
  INTRO = 'INTRO',
  DASHBOARD = 'DASHBOARD'
}