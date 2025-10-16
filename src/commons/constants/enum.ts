/**
 * 감정(Emotion) 관련 상수 및 타입 정의
 */

// 감정 타입 enum
export enum EmotionType {
  HAPPY = 'HAPPY',
  SAD = 'SAD',
  ANGRY = 'ANGRY',
  SURPRISE = 'SURPRISE',
  ETC = 'ETC'
}

// 이미지 사이즈 타입
export enum ImageSize {
  MEDIUM = 'M',
  SMALL = 'S'
}

// 감정별 이미지 정보 인터페이스
export interface EmotionImageInfo {
  medium: string;
  small: string;
}

// 감정 정보 인터페이스
export interface EmotionInfo {
  label: string;
  images: EmotionImageInfo;
  color: string;
}

// 감정별 상세 정보 매핑
export const EMOTION_CONFIG: Record<EmotionType, EmotionInfo> = {
  [EmotionType.HAPPY]: {
    label: '행복해요',
    images: {
      medium: 'emotion-happy-m.svg',
      small: 'emotion-happy-s.svg'
    },
    color: 'red60'
  },
  [EmotionType.SAD]: {
    label: '슬퍼요',
    images: {
      medium: 'emotion-sad-m.svg',
      small: 'emotion-sad-s.svg'
    },
    color: 'blue60'
  },
  [EmotionType.ANGRY]: {
    label: '화나요',
    images: {
      medium: 'emotion-angry-m.svg',
      small: 'emotion-angry-s.svg'
    },
    color: 'gray60'
  },
  [EmotionType.SURPRISE]: {
    label: '놀랐어요',
    images: {
      medium: 'emotion-surprise-m.svg',
      small: 'emotion-surprise-s.svg'
    },
    color: 'yellow60'
  },
  [EmotionType.ETC]: {
    label: '기타',
    images: {
      medium: 'emotion-etc-m.svg',
      small: 'emotion-etc-s.svg'
    },
    color: 'green60'
  }
};

// 유틸리티 함수들
export const getEmotionLabel = (emotionType: EmotionType): string => {
  return EMOTION_CONFIG[emotionType].label;
};

export const getEmotionImage = (emotionType: EmotionType, size: ImageSize): string => {
  const config = EMOTION_CONFIG[emotionType];
  return size === ImageSize.MEDIUM ? config.images.medium : config.images.small;
};

export const getEmotionColor = (emotionType: EmotionType): string => {
  return EMOTION_CONFIG[emotionType].color;
};

export const getAllEmotionTypes = (): EmotionType[] => {
  return Object.values(EmotionType);
};

export const getEmotionInfo = (emotionType: EmotionType): EmotionInfo => {
  return EMOTION_CONFIG[emotionType];
};
