import React, { createContext, useContext, useState, useEffect } from 'react';

/**
 * 앱 모드 타입 정의
 * - 'normal': 일반 모드 (성인/보호자)
 * - 'kids': 키즈 모드 (15세 이하 아동)
 */
export const APP_MODES = {
  NORMAL: 'normal',
  KIDS: 'kids',
};

/**
 * ModeContext
 * 앱 전체의 모드 상태를 관리하는 Context
 */
const ModeContext = createContext();

/**
 * ModeProvider
 * 모드 상태와 전환 함수를 제공하는 Provider 컴포넌트
 */
export const ModeProvider = ({ children }) => {
  // localStorage에서 저장된 모드 불러오기, 기본값은 'normal'
  const [mode, setMode] = useState(() => {
    try {
      const savedMode = localStorage.getItem('appMode');
      return savedMode === APP_MODES.KIDS ? APP_MODES.KIDS : APP_MODES.NORMAL;
    } catch (error) {
      console.error('localStorage에서 모드를 불러오는 중 오류 발생:', error);
      return APP_MODES.NORMAL;
    }
  });

  // 키즈 모드인지 확인하는 헬퍼 함수
  const isKidsMode = mode === APP_MODES.KIDS;

  /**
   * 모드를 전환하는 함수
   * @param {string} newMode - 전환할 모드 ('normal' 또는 'kids')
   */
  const switchMode = (newMode) => {
    if (newMode !== APP_MODES.NORMAL && newMode !== APP_MODES.KIDS) {
      console.error('유효하지 않은 모드:', newMode);
      return;
    }

    setMode(newMode);

    try {
      localStorage.setItem('appMode', newMode);
      console.log(`모드 전환: ${mode} → ${newMode}`);
    } catch (error) {
      console.error('localStorage에 모드를 저장하는 중 오류 발생:', error);
    }
  };

  /**
   * 키즈 모드로 전환
   */
  const switchToKidsMode = () => switchMode(APP_MODES.KIDS);

  /**
   * 일반 모드로 전환
   */
  const switchToNormalMode = () => switchMode(APP_MODES.NORMAL);

  /**
   * 모드 토글 (일반 ↔ 키즈)
   */
  const toggleMode = () => {
    switchMode(isKidsMode ? APP_MODES.NORMAL : APP_MODES.KIDS);
  };

  // 모드가 변경될 때마다 body에 클래스 추가/제거 (CSS 스타일링용)
  useEffect(() => {
    if (isKidsMode) {
      document.body.classList.add('kids-mode');
      document.body.classList.remove('normal-mode');
    } else {
      document.body.classList.add('normal-mode');
      document.body.classList.remove('kids-mode');
    }
  }, [isKidsMode]);

  const value = {
    mode,
    isKidsMode,
    switchMode,
    switchToKidsMode,
    switchToNormalMode,
    toggleMode,
  };

  return <ModeContext.Provider value={value}>{children}</ModeContext.Provider>;
};

/**
 * useMode Hook
 * ModeContext를 사용하기 위한 커스텀 Hook
 * @returns {Object} mode, isKidsMode, switchMode 등의 함수
 */
export const useMode = () => {
  const context = useContext(ModeContext);

  if (!context) {
    throw new Error('useMode는 ModeProvider 내에서만 사용할 수 있습니다.');
  }

  return context;
};

export default ModeContext;
