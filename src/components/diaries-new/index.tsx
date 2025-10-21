'use client';

import React, { useState } from 'react';
import styles from './styles.module.css';
import { Input } from '../../commons/components/input';
import { Button } from '../../commons/components/button';
import { EmotionType, getAllEmotionTypes, getEmotionLabel } from '../../commons/constants/enum';

const DiariesNew: React.FC = () => {
  const [selectedEmotion, setSelectedEmotion] = useState<EmotionType | null>(null);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const emotionTypes = getAllEmotionTypes();

  const handleEmotionChange = (emotion: EmotionType) => {
    setSelectedEmotion(emotion);
  };

  const handleSubmit = () => {
    if (!selectedEmotion || !title.trim() || !content.trim()) {
      alert('모든 필드를 입력해주세요.');
      return;
    }
    
    // 일기 등록 로직
    console.log({
      emotion: selectedEmotion,
      title: title.trim(),
      content: content.trim()
    });
  };

  const handleClose = () => {
    // 닫기 로직
    console.log('닫기');
  };

  return (
    <div className={styles.wrapper}>
      {/* Header */}
      <div className={styles.header}>
        <h1 className={styles.headerTitle}>일기 쓰기</h1>
      </div>

      <div className={styles.gap}></div>

      {/* Emotion Box */}
      <div className={styles.emotionBox}>
        <h2 className={styles.emotionTitle}>오늘 기분은 어땟나요?</h2>
        <div className={styles.emotionRadioGroup}>
          {emotionTypes.map((emotion) => (
            <label key={emotion} className={styles.radioLabel}>
              <input
                type="radio"
                name="emotion"
                value={emotion}
                checked={selectedEmotion === emotion}
                onChange={() => handleEmotionChange(emotion)}
                className={styles.radioInput}
              />
              <span className={styles.radioText}>{getEmotionLabel(emotion)}</span>
            </label>
          ))}
        </div>
      </div>

      <div className={styles.gap}></div>

      {/* Input Title */}
      <div className={styles.inputTitle}>
        <Input
          variant="primary"
          size="medium"
          theme="light"
          label="제목"
          placeholder="제목을 입력합니다."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className={styles.titleInput}
        />
      </div>

      <div className={styles.gapSmall}></div>

      {/* Input Content */}
      <div className={styles.inputContent}>
        <label className={styles.contentLabel}>내용</label>
        <textarea
          className={styles.contentTextarea}
          placeholder="내용을 입력합니다."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={5}
        />
      </div>

      <div className={styles.gap}></div>

      {/* Footer */}
      <div className={styles.footer}>
        <Button
          variant="secondary"
          size="medium"
          theme="light"
          onClick={handleClose}
          className={styles.closeButton}
        >
          닫기
        </Button>
        <Button
          variant="primary"
          size="medium"
          theme="light"
          onClick={handleSubmit}
          className={styles.submitButton}
        >
          등록하기
        </Button>
      </div>
    </div>
  );
};

export default DiariesNew;
