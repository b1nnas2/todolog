import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { getClient, supabase } from '../lib/supabase';

/**
 * 전역 상태 ① 로그인 사용자.
 * 헤더, 보호 라우트, 상세 페이지(수정/삭제 버튼 노출) 등 여러 곳에서 필요하므로
 * props 로 계속 내려보내는 대신 Context 로 제공한다.
 */
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [initializing, setInitializing] = useState(true);

  useEffect(() => {
    if (!supabase) {
      setInitializing(false);
      return undefined;
    }
    // 1) 새로고침 시 저장된 세션 복원
    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user ?? null);
      setInitializing(false);
    });
    // 2) 로그인/로그아웃 이벤트 구독 → 상태 갱신 → 헤더 등 리렌더링
    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  const value = useMemo(
    () => ({
      user,
      initializing,
      signIn: async (email, password) => {
        const { error } = await getClient().auth.signInWithPassword({ email, password });
        if (error) throw error;
      },
      signUp: async (email, password) => {
        const { data, error } = await getClient().auth.signUp({ email, password });
        if (error) throw error;
        return { needsEmailConfirm: !data.session };
      },
      signOut: async () => {
        const { error } = await getClient().auth.signOut();
        if (error) throw error;
      },
    }),
    [user, initializing]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth 는 AuthProvider 안에서만 사용할 수 있습니다.');
  return ctx;
}
