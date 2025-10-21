'use client';

import React, { useState } from 'react';
import styles from './styles.module.css';
import { Selectbox } from '@/commons/components/selectbox';
import { SearchBar } from '@/commons/components/searchbar';
import { Button } from '@/commons/components/button';
import { Pagination } from '@/commons/components/pagination';
import { EmotionType, EMOTION_CONFIG, ImageSize, getEmotionImage } from '@/commons/constants/enum';

// 일기 데이터 타입 정의
interface DiaryEntry {
  id: string;
  emotion: EmotionType;
  date: string;
  title: string;
  imageUrl: string;
}

const Diaries: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [searchValue, setSearchValue] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12; // 4x3 그리드

  // 감정별 이미지 매핑 함수 (enum 기반 + /images의 emotion 이미지 사용)
  const getEmotionImageUrl = (emotion: EmotionType): string => {
    // /images 폴더의 emotion 이미지를 enum 기반으로 매핑
    const emotionConfig = EMOTION_CONFIG[emotion];
    // enum에서 정의된 이미지 파일명을 /images 경로로 변환 (svg -> png)
    const imageName = emotionConfig.images.medium.replace('.svg', '.png');
    return `/images/${imageName}`;
  };

  // Mock 데이터 생성 (피그마 디자인 기반 + enum의 emotion 이미지 활용)
  const mockDiaries: DiaryEntry[] = [
    // 첫 번째 페이지 (1-12)
    {
      id: '1',
      emotion: EmotionType.SAD,
      date: '2024. 03. 12',
      title: '타이틀 영역 입니다. 한줄까지만 노출 됩니다.',
      imageUrl: getEmotionImageUrl(EmotionType.SAD)
    },
    {
      id: '2',
      emotion: EmotionType.SURPRISE,
      date: '2024. 03. 12',
      title: '타이틀 영역 입니다.',
      imageUrl: getEmotionImageUrl(EmotionType.SURPRISE)
    },
    {
      id: '3',
      emotion: EmotionType.ANGRY,
      date: '2024. 03. 12',
      title: '타이틀 영역 입니다.',
      imageUrl: getEmotionImageUrl(EmotionType.ANGRY)
    },
    {
      id: '4',
      emotion: EmotionType.HAPPY,
      date: '2024. 03. 12',
      title: '타이틀 영역 입니다.',
      imageUrl: getEmotionImageUrl(EmotionType.HAPPY)
    },
    {
      id: '5',
      emotion: EmotionType.ETC,
      date: '2024. 03. 12',
      title: '타이틀 영역 입니다. 한줄까지만 노출 됩니다.',
      imageUrl: getEmotionImageUrl(EmotionType.ETC)
    },
    {
      id: '6',
      emotion: EmotionType.SURPRISE,
      date: '2024. 03. 12',
      title: '타이틀 영역 입니다.',
      imageUrl: getEmotionImageUrl(EmotionType.SURPRISE)
    },
    {
      id: '7',
      emotion: EmotionType.ANGRY,
      date: '2024. 03. 12',
      title: '타이틀 영역 입니다.',
      imageUrl: getEmotionImageUrl(EmotionType.ANGRY)
    },
    {
      id: '8',
      emotion: EmotionType.HAPPY,
      date: '2024. 03. 12',
      title: '타이틀 영역 입니다.',
      imageUrl: getEmotionImageUrl(EmotionType.HAPPY)
    },
    {
      id: '9',
      emotion: EmotionType.SAD,
      date: '2024. 03. 12',
      title: '타이틀 영역 입니다. 한줄까지만 노출 됩니다.',
      imageUrl: getEmotionImageUrl(EmotionType.SAD)
    },
    {
      id: '10',
      emotion: EmotionType.SURPRISE,
      date: '2024. 03. 12',
      title: '타이틀 영역 입니다.',
      imageUrl: getEmotionImageUrl(EmotionType.SURPRISE)
    },
    {
      id: '11',
      emotion: EmotionType.ANGRY,
      date: '2024. 03. 12',
      title: '타이틀 영역 입니다.',
      imageUrl: getEmotionImageUrl(EmotionType.ANGRY)
    },
    {
      id: '12',
      emotion: EmotionType.HAPPY,
      date: '2024. 03. 12',
      title: '타이틀 영역 입니다.',
      imageUrl: getEmotionImageUrl(EmotionType.HAPPY)
    },
    // 두 번째 페이지 (13-24)
    {
      id: '13',
      emotion: EmotionType.ETC,
      date: '2024. 03. 11',
      title: '두 번째 페이지 일기 1',
      imageUrl: getEmotionImageUrl(EmotionType.ETC)
    },
    {
      id: '14',
      emotion: EmotionType.HAPPY,
      date: '2024. 03. 11',
      title: '두 번째 페이지 일기 2',
      imageUrl: getEmotionImageUrl(EmotionType.HAPPY)
    },
    {
      id: '15',
      emotion: EmotionType.SAD,
      date: '2024. 03. 11',
      title: '두 번째 페이지 일기 3',
      imageUrl: getEmotionImageUrl(EmotionType.SAD)
    },
    {
      id: '16',
      emotion: EmotionType.SURPRISE,
      date: '2024. 03. 11',
      title: '두 번째 페이지 일기 4',
      imageUrl: getEmotionImageUrl(EmotionType.SURPRISE)
    },
    {
      id: '17',
      emotion: EmotionType.ANGRY,
      date: '2024. 03. 11',
      title: '두 번째 페이지 일기 5',
      imageUrl: getEmotionImageUrl(EmotionType.ANGRY)
    },
    {
      id: '18',
      emotion: EmotionType.HAPPY,
      date: '2024. 03. 11',
      title: '두 번째 페이지 일기 6',
      imageUrl: getEmotionImageUrl(EmotionType.HAPPY)
    },
    {
      id: '19',
      emotion: EmotionType.ETC,
      date: '2024. 03. 11',
      title: '두 번째 페이지 일기 7',
      imageUrl: getEmotionImageUrl(EmotionType.ETC)
    },
    {
      id: '20',
      emotion: EmotionType.SAD,
      date: '2024. 03. 11',
      title: '두 번째 페이지 일기 8',
      imageUrl: getEmotionImageUrl(EmotionType.SAD)
    },
    {
      id: '21',
      emotion: EmotionType.SURPRISE,
      date: '2024. 03. 11',
      title: '두 번째 페이지 일기 9',
      imageUrl: getEmotionImageUrl(EmotionType.SURPRISE)
    },
    {
      id: '22',
      emotion: EmotionType.ANGRY,
      date: '2024. 03. 11',
      title: '두 번째 페이지 일기 10',
      imageUrl: getEmotionImageUrl(EmotionType.ANGRY)
    },
    {
      id: '23',
      emotion: EmotionType.HAPPY,
      date: '2024. 03. 11',
      title: '두 번째 페이지 일기 11',
      imageUrl: getEmotionImageUrl(EmotionType.HAPPY)
    },
    {
      id: '24',
      emotion: EmotionType.ETC,
      date: '2024. 03. 11',
      title: '두 번째 페이지 일기 12',
      imageUrl: getEmotionImageUrl(EmotionType.ETC)
    },
    // 세 번째 페이지 (25-30) - 부분적으로 채워진 페이지
    {
      id: '25',
      emotion: EmotionType.SAD,
      date: '2024. 03. 10',
      title: '세 번째 페이지 일기 1',
      imageUrl: getEmotionImageUrl(EmotionType.SAD)
    },
    {
      id: '26',
      emotion: EmotionType.SURPRISE,
      date: '2024. 03. 10',
      title: '세 번째 페이지 일기 2',
      imageUrl: getEmotionImageUrl(EmotionType.SURPRISE)
    },
    {
      id: '27',
      emotion: EmotionType.ANGRY,
      date: '2024. 03. 10',
      title: '세 번째 페이지 일기 3',
      imageUrl: getEmotionImageUrl(EmotionType.ANGRY)
    },
    {
      id: '28',
      emotion: EmotionType.HAPPY,
      date: '2024. 03. 10',
      title: '세 번째 페이지 일기 4',
      imageUrl: getEmotionImageUrl(EmotionType.HAPPY)
    },
    {
      id: '29',
      emotion: EmotionType.ETC,
      date: '2024. 03. 10',
      title: '세 번째 페이지 일기 5',
      imageUrl: getEmotionImageUrl(EmotionType.ETC)
    },
    {
      id: '30',
      emotion: EmotionType.SAD,
      date: '2024. 03. 10',
      title: '세 번째 페이지 일기 6',
      imageUrl: getEmotionImageUrl(EmotionType.SAD)
    }
  ];

  const filterOptions = [
    { value: 'all', label: '전체' },
    { value: 'recent', label: '최근' },
    { value: 'favorite', label: '즐겨찾기' }
  ];

  const handleFilterChange = (value: string) => {
    setSelectedFilter(value);
  };

  const handleSearchChange = (value: string) => {
    setSearchValue(value);
  };

  const handleSearch = (value: string) => {
    console.log('검색:', value);
  };

  const handleWriteDiary = () => {
    console.log('일기쓰기 클릭');
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  // 현재 페이지에 표시할 일기 데이터 계산
  const totalPages = Math.ceil(mockDiaries.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentDiaries = mockDiaries.slice(startIndex, endIndex);

  // 감정별 색상 매핑 (globals.css 변수 토큰 활용)
  const getEmotionColor = (emotion: EmotionType): string => {
    switch (emotion) {
      case EmotionType.HAPPY:
        return 'var(--color-status-error)'; // 빨간색 계열
      case EmotionType.SAD:
        return 'var(--color-interactive-primary)'; // 파란색 계열
      case EmotionType.ANGRY:
        return 'var(--color-text-secondary)'; // 회색 계열
      case EmotionType.SURPRISE:
        return 'var(--color-status-warning)'; // 노란색 계열
      case EmotionType.ETC:
        return 'var(--color-status-info)'; // 보라색 계열
      default:
        return 'var(--color-text-primary)';
    }
  };

  // 일기 카드 컴포넌트
  const DiaryCard: React.FC<{ diary: DiaryEntry }> = ({ diary }) => {
    const emotionConfig = EMOTION_CONFIG[diary.emotion];
    const emotionColor = getEmotionColor(diary.emotion);
    
    return (
      <div className={styles.diaryCard}>
        <div className={styles.cardImageContainer}>
          <img 
            src={diary.imageUrl} 
            alt={diary.title}
            className={styles.cardImage}
          />
          <button className={styles.closeButton}>
            <img src="/icons/close_outline_light_s.svg" alt="닫기" />
          </button>
        </div>
        <div className={styles.cardContent}>
          <div className={styles.cardHeader}>
            <span 
              className={styles.emotionText}
              style={{ color: emotionColor }}
            >
              {emotionConfig.label}
            </span>
            <span className={styles.dateText}>{diary.date}</span>
          </div>
          <div className={styles.cardTitle}>
            {diary.title}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className={styles.container}>
      {/* Gap */}
      <div className={styles.gap}></div>
      
      {/* Search */}
      <div className={styles.search}>
        <div className={styles.searchContent}>
          <div className={styles.searchLeft}>
            <Selectbox
              variant="primary"
              size="medium"
              theme="light"
              options={filterOptions}
              value={selectedFilter}
              onChange={handleFilterChange}
              className={styles.filterSelect}
            />
            <SearchBar
              variant="primary"
              size="medium"
              theme="light"
              value={searchValue}
              onChange={handleSearchChange}
              onSearch={handleSearch}
              placeholder="검색어를 입력해 주세요."
              className={styles.searchBar}
            />
          </div>
          <div className={styles.searchRight}>
            <Button
              variant="primary"
              size="medium"
              theme="light"
              onClick={handleWriteDiary}
              className={styles.writeButton}
            >
              일기쓰기
            </Button>
          </div>
        </div>
      </div>
      
      {/* Gap */}
      <div className={styles.gap2}></div>
      
      {/* Main */}
      <div className={styles.main}>
        <div className={styles.diaryGrid}>
          {currentDiaries.map((diary) => (
            <DiaryCard key={diary.id} diary={diary} />
          ))}
        </div>
      </div>
      
      {/* Gap */}
      <div className={styles.gap3}></div>
      
      {/* Pagination */}
      <div className={styles.pagination}>
        <Pagination
          variant="primary"
          size="small"
          theme="light"
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
          showNavigation={true}
          maxVisiblePages={5}
          className={styles.paginationComponent}
        />
      </div>
      
      {/* Gap */}
      <div className={styles.gap4}></div>
    </div>
  );
};

export default Diaries;
