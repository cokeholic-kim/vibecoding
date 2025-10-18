'use client';

import React, { useState } from 'react';
import { Toggle } from '@/commons/components/toggle';

/**
 * Toggle 컴포넌트 테스트 페이지
 * 모든 variant, size, theme 조합을 테스트
 */
export default function TestTogglePage() {
  const [toggleStates, setToggleStates] = useState<Record<string, boolean>>({});

  const handleToggleChange = (key: string) => (checked: boolean) => {
    setToggleStates(prev => ({ ...prev, [key]: checked }));
  };

  const variants = ['primary', 'secondary', 'tertiary'] as const;
  const sizes = ['small', 'medium', 'large'] as const;
  const themes = ['light', 'dark'] as const;

  return (
    <div className="min-h-screen p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-8 text-center">
          Toggle 컴포넌트 테스트
        </h1>
        
        <div className="mb-12">
          <h2 className="text-xl font-semibold mb-4">Figma 기반 디자인</h2>
          <p className="text-gray-600 mb-6">
            • 꺼진 상태: #e4e4e4 배경, 흰색 thumb 왼쪽<br/>
            • 켜진 상태: #3ad84a 배경, 흰색 thumb 오른쪽<br/>
            • 기본 크기: 58x32px, thumb: 24x24px
          </p>
        </div>

        {themes.map(theme => (
          <div key={theme} className={`mb-12 p-6 rounded-lg ${
            theme === 'dark' ? 'bg-gray-900 text-white' : 'bg-gray-50'
          }`}>
            <h2 className="text-2xl font-semibold mb-6 capitalize">
              {theme} Theme
            </h2>
            
            {variants.map(variant => (
              <div key={variant} className="mb-8">
                <h3 className="text-lg font-medium mb-4 capitalize">
                  {variant} Variant
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {sizes.map(size => {
                    const key = `${theme}-${variant}-${size}`;
                    return (
                      <div key={size} className="space-y-4">
                        <h4 className="font-medium capitalize">{size} Size</h4>
                        
                        {/* 라벨 없는 토글 */}
                        <div className="flex items-center gap-4">
                          <Toggle
                            variant={variant}
                            size={size}
                            theme={theme}
                            checked={toggleStates[key] || false}
                            onChange={handleToggleChange(key)}
                          />
                          <span className="text-sm">
                            {toggleStates[key] ? '켜짐' : '꺼짐'}
                          </span>
                        </div>
                        
                        {/* 라벨 있는 토글 */}
                        <Toggle
                          variant={variant}
                          size={size}
                          theme={theme}
                          label={`${variant} ${size} 토글`}
                          checked={toggleStates[`${key}-labeled`] || false}
                          onChange={handleToggleChange(`${key}-labeled`)}
                        />
                        
                        {/* 비활성화된 토글 */}
                        <Toggle
                          variant={variant}
                          size={size}
                          theme={theme}
                          label="비활성화됨"
                          checked={false}
                          disabled
                        />
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        ))}
        
        {/* 상태 표시 */}
        <div className="mt-12 p-6 bg-blue-50 rounded-lg">
          <h3 className="text-lg font-semibold mb-4">현재 토글 상태</h3>
          <pre className="text-sm bg-white p-4 rounded overflow-auto">
            {JSON.stringify(toggleStates, null, 2)}
          </pre>
        </div>
      </div>
    </div>
  );
}

