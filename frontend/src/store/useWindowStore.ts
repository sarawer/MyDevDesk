import { create } from 'zustand';

export interface WindowItem {
  id: string;
  title: string;
  iconName: string;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
  position: { x: number; y: number };
  size: { width: number; height: number };
}

interface WindowState {
  windows: Record<string, WindowItem>;
  topZIndex: number;
  openWindow: (id: string) => void;
  closeWindow: (id: string) => void;
  minimizeWindow: (id: string) => void;
  toggleMaximizeWindow: (id: string) => void;
  bringToFront: (id: string) => void;
  updatePosition: (id: string, position: { x: number; y: number }) => void;
}

const INITIAL_WINDOWS: Record<string, WindowItem> = {
  auth: {
    id: 'auth',
    title: 'Authentication & Workspace',
    iconName: 'ShieldCheck',
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 10,
    position: { x: 120, y: 70 },
    size: { width: 440, height: 540 },
  },
  notes: {
    id: 'notes',
    title: 'DevNotes — Markdown Workspace',
    iconName: 'FileText',
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 10,
    position: { x: 160, y: 80 },
    size: { width: 720, height: 500 },
  },
  deadlines: {
    id: 'deadlines',
    title: 'Deadlines & Exam Tracker',
    iconName: 'Calendar',
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 10,
    position: { x: 200, y: 90 },
    size: { width: 680, height: 480 },
  },
  scratchpad: {
    id: 'scratchpad',
    title: 'Code Scratchpad & Runner',
    iconName: 'Code2',
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 10,
    position: { x: 240, y: 100 },
    size: { width: 750, height: 520 },
  },
  vault: {
    id: 'vault',
    title: 'Cloud Vault — Academic Assets',
    iconName: 'FolderLock',
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 10,
    position: { x: 180, y: 110 },
    size: { width: 640, height: 460 },
  },
  terminal: {
    id: 'terminal',
    title: 'Interactive Terminal',
    iconName: 'Terminal',
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 10,
    position: { x: 220, y: 120 },
    size: { width: 660, height: 420 },
  },
  settings: {
    id: 'settings',
    title: 'System Settings',
    iconName: 'Settings',
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 10,
    position: { x: 260, y: 130 },
    size: { width: 520, height: 420 },
  },
  register: {
    id: 'register',
    title: 'Create Cloud Workspace',
    iconName: 'UserPlus',
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 10,
    position: { x: 300, y: 60 },
    size: { width: 460, height: 560 },
  },
};

export const useWindowStore = create<WindowState>((set, get) => ({
  windows: INITIAL_WINDOWS,
  topZIndex: 10,

  openWindow: (id: string) => {
    const { windows, topZIndex } = get();
    const target = windows[id];
    if (!target) return;

    const newZIndex = topZIndex + 1;
    set({
      topZIndex: newZIndex,
      windows: {
        ...windows,
        [id]: {
          ...target,
          isOpen: true,
          isMinimized: false,
          zIndex: newZIndex,
        },
      },
    });
  },

  closeWindow: (id: string) => {
    const { windows } = get();
    const target = windows[id];
    if (!target) return;

    set({
      windows: {
        ...windows,
        [id]: {
          ...target,
          isOpen: false,
          isMinimized: false,
        },
      },
    });
  },

  minimizeWindow: (id: string) => {
    const { windows } = get();
    const target = windows[id];
    if (!target) return;

    set({
      windows: {
        ...windows,
        [id]: {
          ...target,
          isMinimized: true,
        },
      },
    });
  },

  toggleMaximizeWindow: (id: string) => {
    const { windows } = get();
    const target = windows[id];
    if (!target) return;

    set({
      windows: {
        ...windows,
        [id]: {
          ...target,
          isMaximized: !target.isMaximized,
        },
      },
    });
  },

  bringToFront: (id: string) => {
    const { windows, topZIndex } = get();
    const target = windows[id];
    if (!target) return;

    const newZIndex = topZIndex + 1;
    set({
      topZIndex: newZIndex,
      windows: {
        ...windows,
        [id]: {
          ...target,
          isMinimized: false,
          zIndex: newZIndex,
        },
      },
    });
  },

  updatePosition: (id: string, position: { x: number; y: number }) => {
    const { windows } = get();
    const target = windows[id];
    if (!target) return;

    set({
      windows: {
        ...windows,
        [id]: {
          ...target,
          position,
        },
      },
    });
  },
}));

