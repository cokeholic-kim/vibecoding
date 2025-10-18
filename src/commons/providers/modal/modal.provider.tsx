'use client';

import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { createPortal } from 'react-dom';

// Modal 타입 정의
export interface ModalConfig {
  id: string;
  title?: string;
  content: ReactNode;
  onClose?: () => void;
  closable?: boolean;
  backdrop?: boolean;
  className?: string;
}

// Modal Context 타입 정의
interface ModalContextType {
  modals: ModalConfig[];
  openModal: (config: Omit<ModalConfig, 'id'>) => string;
  closeModal: (id: string) => void;
  closeAllModals: () => void;
}

// Modal Context 생성
const ModalContext = createContext<ModalContextType | undefined>(undefined);

// Modal Hook
export const useModal = () => {
  const context = useContext(ModalContext);
  if (!context) {
    throw new Error('useModal must be used within a ModalProvider');
  }
  return context;
};

// Modal Component
interface ModalProps {
  config: ModalConfig;
  onClose: (id: string) => void;
}

const Modal: React.FC<ModalProps> = ({ config, onClose }) => {
  const handleBackdropClick = useCallback((e: React.MouseEvent) => {
    if (e.target === e.currentTarget && config.backdrop !== false) {
      onClose(config.id);
    }
  }, [config.id, config.backdrop, onClose]);

  const handleClose = useCallback(() => {
    if (config.onClose) {
      config.onClose();
    }
    onClose(config.id);
  }, [config, onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50"
      onClick={handleBackdropClick}
    >
      <div
        className={`
          relative bg-white rounded-lg shadow-lg p-6 m-4
          ${config.className || ''}
        `}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        {(config.title || config.closable !== false) && (
          <div className="flex items-center justify-between mb-4">
            {config.title && (
              <h2 className="text-lg font-semibold text-gray-900">
                {config.title}
              </h2>
            )}
            {config.closable !== false && (
              <button
                onClick={handleClose}
                className="text-gray-400 hover:text-gray-600 transition-colors"
                aria-label="Close modal"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            )}
          </div>
        )}

        {/* Content */}
        <div className="modal-content">
          {config.content}
        </div>
      </div>
    </div>
  );
};

// Modal Portal Component
const ModalPortal: React.FC<{ children: ReactNode }> = ({ children }) => {
  if (typeof window === 'undefined') {
    return null;
  }

  const modalRoot = document.getElementById('modal-root');
  if (!modalRoot) {
    // modal-root가 없으면 동적으로 생성
    const div = document.createElement('div');
    div.id = 'modal-root';
    document.body.appendChild(div);
    return createPortal(children, div);
  }

  return createPortal(children, modalRoot);
};

// Modal Provider Component
interface ModalProviderProps {
  children: ReactNode;
}

export const ModalProvider: React.FC<ModalProviderProps> = ({ children }) => {
  const [modals, setModals] = useState<ModalConfig[]>([]);

  const openModal = useCallback((config: Omit<ModalConfig, 'id'>) => {
    const id = `modal-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const modalConfig: ModalConfig = { ...config, id };
    
    setModals(prev => [...prev, modalConfig]);
    return id;
  }, []);

  const closeModal = useCallback((id: string) => {
    setModals(prev => prev.filter(modal => modal.id !== id));
  }, []);

  const closeAllModals = useCallback(() => {
    setModals([]);
  }, []);

  const contextValue: ModalContextType = {
    modals,
    openModal,
    closeModal,
    closeAllModals,
  };

  return (
    <ModalContext.Provider value={contextValue}>
      {children}
      <ModalPortal>
        {modals.map(modal => (
          <Modal
            key={modal.id}
            config={modal}
            onClose={closeModal}
          />
        ))}
      </ModalPortal>
    </ModalContext.Provider>
  );
};

export default ModalProvider;

