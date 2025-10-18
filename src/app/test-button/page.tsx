'use client';

import React from 'react';
import { Button } from '@/commons/components/button';

export default function TestButtonPage() {
  return (
    <div style={{ padding: '40px', maxWidth: '1200px', margin: '0 auto' }}>
      <h1 style={{ marginBottom: '40px', fontSize: '32px', fontWeight: 'bold' }}>
        Button Component Test - Figma Design System
      </h1>

      {/* Light Theme */}
      <section style={{ marginBottom: '60px' }}>
        <h2 style={{ marginBottom: '24px', fontSize: '24px', fontWeight: '600' }}>
          Light Theme
        </h2>

        {/* Primary Buttons */}
        <div style={{ marginBottom: '32px' }}>
          <h3 style={{ marginBottom: '16px', fontSize: '18px', fontWeight: '500' }}>
            Primary Variant (#f2f2f2 배경)
          </h3>
          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            <Button variant="primary" size="small" theme="light">
              Small Button
            </Button>
            <Button variant="primary" size="medium" theme="light">
              Medium Button
            </Button>
            <Button variant="primary" size="large" theme="light">
              일기쓰기
            </Button>
            <Button variant="primary" size="large" theme="light" disabled>
              Disabled
            </Button>
          </div>
        </div>

        {/* Secondary Buttons */}
        <div style={{ marginBottom: '32px' }}>
          <h3 style={{ marginBottom: '16px', fontSize: '18px', fontWeight: '500' }}>
            Secondary Variant (투명 배경 + 테두리)
          </h3>
          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            <Button variant="secondary" size="small" theme="light">
              Small Button
            </Button>
            <Button variant="secondary" size="medium" theme="light">
              전체
            </Button>
            <Button variant="secondary" size="large" theme="light">
              Large Button
            </Button>
            <Button variant="secondary" size="large" theme="light" disabled>
              Disabled
            </Button>
          </div>
        </div>

        {/* Tertiary Buttons */}
        <div style={{ marginBottom: '32px' }}>
          <h3 style={{ marginBottom: '16px', fontSize: '18px', fontWeight: '500' }}>
            Tertiary Variant (흰색 배경)
          </h3>
          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            <Button variant="tertiary" size="small" theme="light">
              Small Button
            </Button>
            <Button variant="tertiary" size="medium" theme="light">
              확인
            </Button>
            <Button variant="tertiary" size="large" theme="light">
              Large Button
            </Button>
            <Button variant="tertiary" size="large" theme="light" disabled>
              Disabled
            </Button>
          </div>
        </div>
      </section>

      {/* Dark Theme */}
      <section
        style={{
          marginBottom: '60px',
          padding: '40px',
          backgroundColor: '#1c1c1c',
          borderRadius: '16px',
        }}
      >
        <h2
          style={{
            marginBottom: '24px',
            fontSize: '24px',
            fontWeight: '600',
            color: '#ffffff',
          }}
        >
          Dark Theme
        </h2>

        {/* Primary Buttons - Dark */}
        <div style={{ marginBottom: '32px' }}>
          <h3
            style={{
              marginBottom: '16px',
              fontSize: '18px',
              fontWeight: '500',
              color: '#ffffff',
            }}
          >
            Primary Variant (#f2f2f2 배경)
          </h3>
          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            <Button variant="primary" size="small" theme="dark">
              Small Button
            </Button>
            <Button variant="primary" size="medium" theme="dark">
              Medium Button
            </Button>
            <Button variant="primary" size="large" theme="dark">
              일기쓰기
            </Button>
            <Button variant="primary" size="large" theme="dark" disabled>
              Disabled
            </Button>
          </div>
        </div>

        {/* Secondary Buttons - Dark */}
        <div style={{ marginBottom: '32px' }}>
          <h3
            style={{
              marginBottom: '16px',
              fontSize: '18px',
              fontWeight: '500',
              color: '#ffffff',
            }}
          >
            Secondary Variant (#000000 배경 + #5f5f5f 테두리)
          </h3>
          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            <Button variant="secondary" size="small" theme="dark">
              Small Button
            </Button>
            <Button variant="secondary" size="medium" theme="dark">
              전체
            </Button>
            <Button variant="secondary" size="large" theme="dark">
              Large Button
            </Button>
            <Button variant="secondary" size="large" theme="dark" disabled>
              Disabled
            </Button>
          </div>
        </div>

        {/* Tertiary Buttons - Dark */}
        <div style={{ marginBottom: '32px' }}>
          <h3
            style={{
              marginBottom: '16px',
              fontSize: '18px',
              fontWeight: '500',
              color: '#ffffff',
            }}
          >
            Tertiary Variant (#1c1c1c 배경 + #5f5f5f 테두리)
          </h3>
          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            <Button variant="tertiary" size="small" theme="dark">
              Small Button
            </Button>
            <Button variant="tertiary" size="medium" theme="dark">
              닫기
            </Button>
            <Button variant="tertiary" size="large" theme="dark">
              계속 작성
            </Button>
            <Button variant="tertiary" size="large" theme="dark" disabled>
              Disabled
            </Button>
          </div>
        </div>
      </section>

      {/* Figma Reference */}
      <section
        style={{
          padding: '24px',
          backgroundColor: '#f0f7ff',
          borderRadius: '12px',
          border: '1px solid #bae6fd',
        }}
      >
        <h3 style={{ marginBottom: '16px', fontSize: '18px', fontWeight: '600' }}>
          📐 Figma Design Specs
        </h3>
        <ul style={{ lineHeight: '1.8', color: '#0369a1' }}>
          <li>
            <strong>Font:</strong> Pretendard Variable SemiBold (600)
          </li>
          <li>
            <strong>Font Size:</strong> 18px (large), 16px (medium), 14px (small)
          </li>
          <li>
            <strong>Line Height:</strong> 24px
          </li>
          <li>
            <strong>Letter Spacing:</strong> -0.18px (large), -0.16px (medium),
            -0.14px (small)
          </li>
          <li>
            <strong>Border Radius:</strong> 8px
          </li>
          <li>
            <strong>Height:</strong> 48px (medium/large), 32px (small)
          </li>
          <li>
            <strong>Primary:</strong> #f2f2f2 배경 + #000000 텍스트
          </li>
          <li>
            <strong>Secondary (Dark):</strong> #000000 배경 + #5f5f5f 테두리 +
            #c7c7c7 텍스트
          </li>
          <li>
            <strong>Tertiary (Dark):</strong> #1c1c1c 배경 + #5f5f5f 테두리 +
            #ffffff 텍스트
          </li>
          <li>
            <strong>Disabled:</strong> #333333 배경 + #777777 텍스트
          </li>
        </ul>
      </section>
    </div>
  );
}

