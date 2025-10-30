import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useMode } from '../hooks/useMode';

/**
 * ModeGuard 컴포넌트
 * 현재 모드에 따라 적절한 페이지로 리다이렉트하는 라우팅 가드
 *
 * 규칙:
 * - 키즈 모드: /kids/* 페이지만 접근 가능
 * - 일반 모드: 일반 페이지만 접근 가능 (/kids/* 제외)
 * - 공통 페이지: /, /login, /additional-info는 모든 모드에서 접근 가능
 */
const ModeGuard = ({ children }) => {
  const { isKidsMode } = useMode();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const currentPath = location.pathname;

    // 공통 페이지는 모든 모드에서 접근 가능
    const commonPaths = ['/', '/login', '/additional-info'];
    if (commonPaths.includes(currentPath)) {
      return;
    }

    // 키즈 모드일 때
    if (isKidsMode) {
      // 키즈 페이지가 아니면 키즈 대시보드로 리다이렉트
      if (!currentPath.startsWith('/kids')) {
        console.log(`[ModeGuard] 키즈 모드에서 일반 페이지 접근 차단: ${currentPath} → /kids/dashboard`);
        navigate('/kids/dashboard', { replace: true });
      }
    }
    // 일반 모드일 때
    else {
      // 키즈 페이지에 접근하면 일반 홈으로 리다이렉트
      if (currentPath.startsWith('/kids')) {
        console.log(`[ModeGuard] 일반 모드에서 키즈 페이지 접근 차단: ${currentPath} → /home`);
        navigate('/home', { replace: true });
      }
    }
  }, [isKidsMode, location.pathname, navigate]);

  return children;
};

export default ModeGuard;
