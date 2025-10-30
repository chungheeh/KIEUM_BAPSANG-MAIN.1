import React from 'react';
import { useMode, APP_MODES } from '../../hooks/useMode';

/**
 * ModeToggle 컴포넌트
 * 일반 모드 ↔ 키즈 모드 전환을 위한 토글 스위치
 */
const ModeToggle = ({ className = '' }) => {
  const { mode, toggleMode, isKidsMode } = useMode();

  const handleToggle = () => {
    // 보호자 인증이 필요한 경우 여기에 추가
    // 현재는 즉시 전환
    toggleMode();
  };

  return (
    <div className={`flex items-center justify-between p-4 bg-white rounded-lg shadow-sm ${className}`}>
      <div className="flex flex-col">
        <span className="text-lg font-semibold text-gray-800">
          {isKidsMode ? '키즈 모드' : '일반 모드'}
        </span>
        <span className="text-sm text-gray-500">
          {isKidsMode
            ? '아동을 위한 재미있는 화면으로 보여줍니다'
            : '일반 사용자를 위한 화면입니다'}
        </span>
      </div>

      <button
        onClick={handleToggle}
        className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 ${
          isKidsMode
            ? 'bg-gradient-to-r from-purple-500 to-pink-500 focus:ring-purple-500'
            : 'bg-gray-300 focus:ring-gray-400'
        }`}
        role="switch"
        aria-checked={isKidsMode}
        aria-label="모드 전환"
      >
        <span
          className={`inline-block h-6 w-6 transform rounded-full bg-white shadow-lg transition-transform ${
            isKidsMode ? 'translate-x-7' : 'translate-x-1'
          }`}
        >
          {isKidsMode && (
            <span className="flex items-center justify-center h-full text-xs">
              🎨
            </span>
          )}
        </span>
      </button>
    </div>
  );
};

export default ModeToggle;
