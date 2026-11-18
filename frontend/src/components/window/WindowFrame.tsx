import React, { useRef, useState, useEffect } from 'react';
import { Minus, Square, Copy, X } from 'lucide-react';
import { useWindowStore, WindowItem } from '../../store/useWindowStore';

interface WindowFrameProps {
  window: WindowItem;
  icon?: React.ReactNode;
  children: React.ReactNode;
}

export const WindowFrame: React.FC<WindowFrameProps> = ({ window: win, icon, children }) => {
  const { closeWindow, minimizeWindow, toggleMaximizeWindow, bringToFront, updatePosition } = useWindowStore();
  const [isDragging, setIsDragging] = useState(false);
  const dragRef = useRef<{ startX: number; startY: number; initialX: number; initialY: number }>({
    startX: 0,
    startY: 0,
    initialX: win.position.x,
    initialY: win.position.y,
  });

  const handleMouseDown = (e: React.MouseEvent) => {
    bringToFront(win.id);
  };

  const handleTitleBarMouseDown = (e: React.MouseEvent) => {
    if (win.isMaximized) return;
    setIsDragging(true);
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      initialX: win.position.x,
      initialY: win.position.y,
    };
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      const deltaX = e.clientX - dragRef.current.startX;
      const deltaY = e.clientY - dragRef.current.startY;

      const newX = Math.max(10, Math.min(window.innerWidth - 100, dragRef.current.initialX + deltaX));
      const newY = Math.max(10, Math.min(window.innerHeight - 100, dragRef.current.initialY + deltaY));

      updatePosition(win.id, { x: newX, y: newY });
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, win.id, updatePosition]);

  if (!win.isOpen || win.isMinimized) return null;

  return (
    <div
      onMouseDown={handleMouseDown}
      style={{
        zIndex: win.zIndex,
        left: win.isMaximized ? 0 : `${win.position.x}px`,
        top: win.isMaximized ? 0 : `${win.position.y}px`,
        width: win.isMaximized ? '100vw' : `${win.size.width}px`,
        height: win.isMaximized ? 'calc(100vh - 48px)' : `${win.size.height}px`,
      }}
      className={`absolute flex flex-col rounded-xl overflow-hidden shadow-2xl transition-all duration-75 select-text ${
        win.isMaximized ? 'rounded-none' : 'border border-slate-700/80'
      } bg-slate-900/95 backdrop-blur-md`}
    >
      {/* Title Bar */}
      <div
        onMouseDown={handleTitleBarMouseDown}
        onDoubleClick={() => toggleMaximizeWindow(win.id)}
        className="h-10 px-3 bg-slate-950/80 border-b border-slate-800/80 flex items-center justify-between cursor-move select-none"
      >
        <div className="flex items-center gap-2 text-xs font-medium text-slate-200 truncate">
          {icon && <span className="text-sky-400">{icon}</span>}
          <span>{win.title}</span>
        </div>

        {/* Window Action Controls */}
        <div className="flex items-center gap-1">
          <button
            onClick={() => minimizeWindow(win.id)}
            className="p-1.5 rounded-md hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition-colors"
            title="Minimize"
          >
            <Minus size={13} />
          </button>
          <button
            onClick={() => toggleMaximizeWindow(win.id)}
            className="p-1.5 rounded-md hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition-colors"
            title={win.isMaximized ? 'Restore' : 'Maximize'}
          >
            {win.isMaximized ? <Copy size={12} /> : <Square size={12} />}
          </button>
          <button
            onClick={() => closeWindow(win.id)}
            className="p-1.5 rounded-md hover:bg-rose-600/30 text-slate-400 hover:text-rose-300 transition-colors"
            title="Close"
          >
            <X size={14} />
          </button>
        </div>
      </div>

      {/* Window Body */}
      <div className="flex-1 overflow-auto bg-slate-900/60 p-4">
        {children}
      </div>
    </div>
  );
};

