'use client';

import React, { useState } from 'react';
import styles from './styles.module.css';
import { Selectbox } from '@/commons/components/selectbox';
import { SearchBar } from '@/commons/components/searchbar';
import { Button } from '@/commons/components/button';

const Diaries: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [searchValue, setSearchValue] = useState('');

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
        Main Content Area
      </div>
      
      {/* Gap */}
      <div className={styles.gap3}></div>
      
      {/* Pagination */}
      <div className={styles.pagination}>
        Pagination Area
      </div>
      
      {/* Gap */}
      <div className={styles.gap4}></div>
    </div>
  );
};

export default Diaries;
