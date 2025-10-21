'use client';

import React, { useState } from 'react';
import styles from './styles.module.css';
import { Button } from '@/commons/components/button';
import { Input } from '@/commons/components/input';
import { EmotionType, getEmotionLabel, getEmotionImage, ImageSize } from '@/commons/constants/enum';

// Mock 데이터 타입 정의
export interface DiaryDetailData {
  id: string;
  title: string;
  content: string;
  emotion: EmotionType;
  createdAt: string;
}

export interface RetrospectItem {
  id: string;
  content: string;
  createdAt: string;
}

export interface DiariesDetailProps {
  className?: string;
  data?: DiaryDetailData;
}

export const DiariesDetail: React.FC<DiariesDetailProps> = ({ 
  className,
  data 
}) => {
  const [retrospectInput, setRetrospectInput] = useState('');
  const [retrospects, setRetrospects] = useState<RetrospectItem[]>([
    {
      id: '1',
      content: '3년이 지나고 다시 보니 이때가 그립다.',
      createdAt: '2024. 09. 24'
    },
    {
      id: '2', 
      content: '3년이 지나고 다시 보니 이때가 그립다.',
      createdAt: '2024. 09. 24'
    }
  ]);
  // Mock 데이터 (data prop이 없을 때 사용)
  const mockData: DiaryDetailData = {
    id: '1',
    title: '이것은 타이틀 입니다.',
    content: '내용이 들어갑니다내용이 들어갑니다내용이 들어갑니다내용이 들어갑니다내용이 들어갑니다내용이 들어갑니다내용이 들어갑니다내용이 들어갑니다내용이 들어갑니다내용이 들어갑니다내용이 들어갑니다내용이 들어갑니다내용이 들어갑니다내용이 들어갑니다내용이 들어갑니다내용이 들어갑니다내용이 들어갑니다내용이 들어갑니다내용이 들어갑니다내용이 들어갑니다내용이 들어갑니다내용이 들어갑니다내용이 들어갑니다내용이 들어갑니다내용이 들어갑니다내용이 들어갑니다내용이 들어갑니다내용이 들어갑니다내용이 들어갑니다내용이 들어갑니다내용이 들어갑니다내용이 들어갑니다내용이 들어갑니다내용이 들어갑니다내용이 들어갑니다내용이 들어갑니다내용이 들어갑니다내용이 들어갑니다내용이 들어갑니다내용이 들어갑니다내용이 들어갑니다내용이 들어갑니다내용이 들어갑니다내용이 들어갑니다내용이 들어갑니다',
    emotion: EmotionType.HAPPY,
    createdAt: '2024. 07. 12'
  };

  const diaryData = data || mockData;

  const handleCopyContent = () => {
    navigator.clipboard.writeText(diaryData.content);
  };

  const handleEdit = () => {
    // 수정 로직 구현
    console.log('수정 버튼 클릭');
  };

  const handleDelete = () => {
    // 삭제 로직 구현
    console.log('삭제 버튼 클릭');
  };

  const handleRetrospectSubmit = () => {
    if (retrospectInput.trim()) {
      const newRetrospect: RetrospectItem = {
        id: Date.now().toString(),
        content: retrospectInput.trim(),
        createdAt: new Date().toLocaleDateString('ko-KR', {
          year: 'numeric',
          month: '2-digit',
          day: '2-digit'
        }).replace(/\. /g, '. ').replace(/\.$/, '')
      };
      setRetrospects([newRetrospect, ...retrospects]);
      setRetrospectInput('');
    }
  };

  const handleRetrospectKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleRetrospectSubmit();
    }
  };

  return (
    <div className={`${styles.container} ${className || ''}`}>
      {/* Gap */}
      <div className={styles.gap}></div>
      
      {/* Detail Title */}
      <div className={styles.titleSection}>
        <div className={styles.titleArea}>
          <h1 className={styles.title}>{diaryData.title}</h1>
        </div>
        <div className={styles.emotionDateArea}>
          <div className={styles.emotionInfo}>
            <img 
              src={`/images/${getEmotionImage(diaryData.emotion, ImageSize.SMALL).replace('.svg', '.png')}`}
              alt={getEmotionLabel(diaryData.emotion)}
              className={styles.emotionIcon}
            />
            <span className={styles.emotionText}>{getEmotionLabel(diaryData.emotion)}</span>
          </div>
          <div className={styles.dateInfo}>
            <span className={styles.dateText}>{diaryData.createdAt}</span>
            <span className={styles.createdText}>작성</span>
          </div>
        </div>
      </div>
      
      {/* Gap - 24px */}
      <div className={styles.gapMedium}></div>
      
      {/* Detail Content */}
      <div className={styles.contentSection}>
        <div className={styles.contentArea}>
          <div className={styles.contentLabel}>내용</div>
          <div className={styles.contentText}>{diaryData.content}</div>
        </div>
        <div className={styles.copyArea}>
          <button className={styles.copyButton} onClick={handleCopyContent}>
            <img 
              src="/icons/copy_outline_light_m.svg" 
              alt="복사" 
              className={styles.copyIcon}
            />
            <span className={styles.copyText}>내용 복사</span>
          </button>
        </div>
      </div>
      
      {/* Gap - 24px */}
      <div className={styles.gapMedium}></div>
      
      {/* Detail Footer */}
      <div className={styles.detailFooter}>
        <div className={styles.buttonGroup}>
          <Button
            variant="secondary"
            size="small"
            theme="light"
            onClick={handleEdit}
            className={styles.editButton}
          >
            수정
          </Button>
          <Button
            variant="secondary"
            size="small"
            theme="light"
            onClick={handleDelete}
            className={styles.deleteButton}
          >
            삭제
          </Button>
        </div>
      </div>
      
      {/* Gap - 24px */}
      <div className={styles.gapMedium}></div>
      
      {/* Retrospect Input */}
      <div className={styles.retrospectInput}>
        <div className={styles.retrospectLabel}>회고</div>
        <div className={styles.retrospectInputArea}>
          <Input
            variant="primary"
            size="medium"
            theme="light"
            placeholder="회고를 남겨보세요."
            value={retrospectInput}
            onChange={(e) => setRetrospectInput(e.target.value)}
            onKeyPress={handleRetrospectKeyPress}
            className={styles.inputWidth}
          />
          <Button
            variant="primary"
            size="large"
            theme="light"
            onClick={handleRetrospectSubmit}
            className={styles.buttonWidth}
          >
            입력
          </Button>
        </div>
      </div>
      
      {/* Gap */}
      <div className={styles.gapSmall}></div>
      
      {/* Retrospect List */}
      <div className={styles.retrospectList}>
        {retrospects.map((retrospect, index) => (
          <div key={retrospect.id}>
            <div className={styles.retrospectItem}>
              <span className={styles.retrospectText}>{retrospect.content}</span>
              <span className={styles.retrospectDate}>[{retrospect.createdAt}]</span>
            </div>
            {index < retrospects.length - 1 && <div className={styles.retrospectDivider}></div>}
          </div>
        ))}
      </div>
    </div>
  );
};

export default DiariesDetail;
