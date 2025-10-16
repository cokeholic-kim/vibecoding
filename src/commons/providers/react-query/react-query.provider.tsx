'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactNode, useState } from 'react';

interface ReactQueryProviderProps {
  children: ReactNode;
}

export function ReactQueryProvider({ children }: ReactQueryProviderProps) {
  // useState를 사용하여 QueryClient를 생성 (서버/클라이언트 간 인스턴스 공유 방지)
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            // 데이터가 stale(신선하지 않은)로 간주되는 시간
            staleTime: 60 * 1000, // 1분
            // 백그라운드에서 자동으로 데이터를 다시 가져오는 시간
            gcTime: 5 * 60 * 1000, // 5분 (이전 cacheTime)
            // 윈도우 포커스 시 자동 refetch 비활성화
            refetchOnWindowFocus: false,
            // 재연결 시 자동 refetch 활성화
            refetchOnReconnect: true,
            // 컴포넌트 마운트 시 자동 refetch 비활성화
            refetchOnMount: false,
            // 재시도 설정
            retry: 1,
            // 재시도 지연 (exponential backoff)
            retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
          },
          mutations: {
            // mutation 재시도 비활성화 (기본값)
            retry: 0,
          },
        },
      })
  );

  return (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  );
}

