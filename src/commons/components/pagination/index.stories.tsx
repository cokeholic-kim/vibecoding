import type { Meta, StoryObj } from '@storybook/nextjs';
import { Pagination } from './index';
import { useState } from 'react';

const meta: Meta<typeof Pagination> = {
  title: 'Commons/Components/Pagination',
  component: Pagination,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Figma 디자인 시스템을 기반으로 한 페이지네이션 컴포넌트입니다. 다양한 variant, size, theme을 지원하며 페이지 탐색 기능을 제공합니다.',
      },
    },
    componentSubtitle: '재사용 가능한 페이지네이션 컴포넌트',
  },
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div style={{ padding: '20px' }}>
        <Story />
      </div>
    ),
  ],
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['primary', 'secondary', 'tertiary'],
      description: '페이지네이션의 스타일 변형',
      table: {
        defaultValue: { summary: 'primary' },
      },
    },
    size: {
      control: { type: 'select' },
      options: ['small', 'medium', 'large'],
      description: '페이지네이션의 크기',
      table: {
        defaultValue: { summary: 'small' },
      },
    },
    theme: {
      control: { type: 'select' },
      options: ['light', 'dark'],
      description: '페이지네이션의 테마',
      table: {
        defaultValue: { summary: 'light' },
      },
    },
    currentPage: {
      control: { type: 'number', min: 1 },
      description: '현재 페이지 번호',
    },
    totalPages: {
      control: { type: 'number', min: 1 },
      description: '전체 페이지 수',
    },
    showNavigation: {
      control: { type: 'boolean' },
      description: '이전/다음 페이지 네비게이션 버튼 표시 여부',
      table: {
        defaultValue: { summary: 'true' },
      },
    },
    maxVisiblePages: {
      control: { type: 'number', min: 3, max: 10 },
      description: '표시할 최대 페이지 번호 개수',
      table: {
        defaultValue: { summary: '5' },
      },
    },
    disabled: {
      control: { type: 'boolean' },
      description: '페이지네이션 비활성화 상태',
    },
    onPageChange: {
      action: 'pageChanged',
      description: '페이지 변경 이벤트 핸들러',
    },
  },
  args: {
    currentPage: 1,
    totalPages: 10,
    onPageChange: (page: number) => console.log('Page changed to:', page),
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// 기본 스토리
export const Default: Story = {
  args: {
    currentPage: 1,
    totalPages: 10,
  },
};

// Variant 스토리들
export const Primary: Story = {
  args: {
    variant: 'primary',
    currentPage: 3,
    totalPages: 10,
  },
};

export const Secondary: Story = {
  args: {
    variant: 'secondary',
    currentPage: 3,
    totalPages: 10,
  },
};

export const Tertiary: Story = {
  args: {
    variant: 'tertiary',
    currentPage: 3,
    totalPages: 10,
  },
};

// Size 스토리들
export const Small: Story = {
  args: {
    size: 'small',
    currentPage: 3,
    totalPages: 10,
  },
};

export const Medium: Story = {
  args: {
    size: 'medium',
    currentPage: 3,
    totalPages: 10,
  },
};

export const Large: Story = {
  args: {
    size: 'large',
    currentPage: 3,
    totalPages: 10,
  },
};

// Theme 스토리들
export const LightTheme: Story = {
  args: {
    theme: 'light',
    currentPage: 3,
    totalPages: 10,
  },
  parameters: {
    backgrounds: { default: 'light' },
  },
};

export const DarkTheme: Story = {
  args: {
    theme: 'dark',
    currentPage: 3,
    totalPages: 10,
  },
  parameters: {
    backgrounds: { default: 'dark' },
  },
};

// 페이지 수별 스토리들
export const FewPages: Story = {
  args: {
    currentPage: 2,
    totalPages: 3,
  },
  parameters: {
    docs: {
      description: {
        story: '페이지 수가 적을 때의 페이지네이션입니다.',
      },
    },
  },
};

export const ManyPages: Story = {
  args: {
    currentPage: 15,
    totalPages: 50,
  },
  parameters: {
    docs: {
      description: {
        story: '페이지 수가 많을 때의 페이지네이션입니다. 생략 표시(...)가 나타납니다.',
      },
    },
  },
};

export const FirstPage: Story = {
  args: {
    currentPage: 1,
    totalPages: 20,
  },
  parameters: {
    docs: {
      description: {
        story: '첫 번째 페이지에 있을 때의 상태입니다.',
      },
    },
  },
};

export const LastPage: Story = {
  args: {
    currentPage: 20,
    totalPages: 20,
  },
  parameters: {
    docs: {
      description: {
        story: '마지막 페이지에 있을 때의 상태입니다.',
      },
    },
  },
};

export const MiddlePage: Story = {
  args: {
    currentPage: 10,
    totalPages: 20,
  },
  parameters: {
    docs: {
      description: {
        story: '중간 페이지에 있을 때의 상태입니다.',
      },
    },
  },
};

// 옵션별 스토리들
export const WithoutNavigation: Story = {
  args: {
    currentPage: 5,
    totalPages: 20,
    showNavigation: false,
  },
  parameters: {
    docs: {
      description: {
        story: '네비게이션 버튼 없이 페이지 번호만 있는 페이지네이션입니다.',
      },
    },
  },
};

export const CustomMaxVisible: Story = {
  args: {
    currentPage: 10,
    totalPages: 30,
    maxVisiblePages: 7,
  },
  parameters: {
    docs: {
      description: {
        story: '표시할 최대 페이지 번호를 7개로 설정한 페이지네이션입니다.',
      },
    },
  },
};

// 상태 스토리들
export const Disabled: Story = {
  args: {
    currentPage: 5,
    totalPages: 20,
    disabled: true,
  },
  parameters: {
    docs: {
      description: {
        story: '비활성화된 페이지네이션입니다.',
      },
    },
  },
};

export const SinglePage: Story = {
  args: {
    currentPage: 1,
    totalPages: 1,
  },
  parameters: {
    docs: {
      description: {
        story: '페이지가 하나뿐일 때의 페이지네이션입니다.',
      },
    },
  },
};

// 모든 Variant 조합 스토리
export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div>
        <h4 style={{ margin: '0 0 8px 0' }}>Primary</h4>
        <Pagination variant="primary" currentPage={3} totalPages={10} onPageChange={() => {}} />
      </div>
      <div>
        <h4 style={{ margin: '0 0 8px 0' }}>Secondary</h4>
        <Pagination variant="secondary" currentPage={3} totalPages={10} onPageChange={() => {}} />
      </div>
      <div>
        <h4 style={{ margin: '0 0 8px 0' }}>Tertiary</h4>
        <Pagination variant="tertiary" currentPage={3} totalPages={10} onPageChange={() => {}} />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: '모든 variant를 한 번에 볼 수 있는 스토리입니다.',
      },
    },
  },
};

// 모든 Size 조합 스토리
export const AllSizes: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', alignItems: 'center' }}>
      <div>
        <h4 style={{ margin: '0 0 8px 0', textAlign: 'center' }}>Small</h4>
        <Pagination size="small" currentPage={3} totalPages={10} onPageChange={() => {}} />
      </div>
      <div>
        <h4 style={{ margin: '0 0 8px 0', textAlign: 'center' }}>Medium</h4>
        <Pagination size="medium" currentPage={3} totalPages={10} onPageChange={() => {}} />
      </div>
      <div>
        <h4 style={{ margin: '0 0 8px 0', textAlign: 'center' }}>Large</h4>
        <Pagination size="large" currentPage={3} totalPages={10} onPageChange={() => {}} />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: '모든 size를 한 번에 볼 수 있는 스토리입니다.',
      },
    },
  },
};

// Light Theme 모든 조합
export const LightThemeVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      <div>
        <h3 style={{ margin: '0 0 16px 0' }}>Light Theme - All Variants</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <Pagination theme="light" variant="primary" currentPage={3} totalPages={10} onPageChange={() => {}} />
          <Pagination theme="light" variant="secondary" currentPage={3} totalPages={10} onPageChange={() => {}} />
          <Pagination theme="light" variant="tertiary" currentPage={3} totalPages={10} onPageChange={() => {}} />
        </div>
      </div>
      <div>
        <h3 style={{ margin: '0 0 16px 0' }}>Light Theme - All Sizes</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', alignItems: 'center' }}>
          <Pagination theme="light" size="small" currentPage={3} totalPages={10} onPageChange={() => {}} />
          <Pagination theme="light" size="medium" currentPage={3} totalPages={10} onPageChange={() => {}} />
          <Pagination theme="light" size="large" currentPage={3} totalPages={10} onPageChange={() => {}} />
        </div>
      </div>
    </div>
  ),
  parameters: {
    backgrounds: { default: 'light' },
    docs: {
      description: {
        story: 'Light theme에서의 모든 variant와 size 조합입니다.',
      },
    },
  },
};

// Dark Theme 모든 조합
export const DarkThemeVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px', padding: '20px', backgroundColor: '#1a1a1a', minHeight: '100vh' }}>
      <div>
        <h3 style={{ margin: '0 0 16px 0', color: 'white' }}>Dark Theme - All Variants (개선된 피그마 디자인)</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <p style={{ color: '#a0a0a0', fontSize: '14px', margin: '0 0 8px 0' }}>Primary - 흰색 활성 버튼</p>
            <Pagination theme="dark" variant="primary" currentPage={3} totalPages={10} onPageChange={() => {}} />
          </div>
          <div>
            <p style={{ color: '#a0a0a0', fontSize: '14px', margin: '0 0 8px 0' }}>Secondary - 파란색 활성 버튼</p>
            <Pagination theme="dark" variant="secondary" currentPage={3} totalPages={10} onPageChange={() => {}} />
          </div>
          <div>
            <p style={{ color: '#a0a0a0', fontSize: '14px', margin: '0 0 8px 0' }}>Tertiary - 흰색 활성 버튼 (보더 없음)</p>
            <Pagination theme="dark" variant="tertiary" currentPage={3} totalPages={10} onPageChange={() => {}} />
          </div>
        </div>
      </div>
      <div>
        <h3 style={{ margin: '0 0 16px 0', color: 'white' }}>Dark Theme - All Sizes</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', alignItems: 'center' }}>
          <Pagination theme="dark" size="small" currentPage={3} totalPages={10} onPageChange={() => {}} />
          <Pagination theme="dark" size="medium" currentPage={3} totalPages={10} onPageChange={() => {}} />
          <Pagination theme="dark" size="large" currentPage={3} totalPages={10} onPageChange={() => {}} />
        </div>
      </div>
      <div>
        <h3 style={{ margin: '0 0 16px 0', color: 'white' }}>Dark Theme - Navigation Icons Test (개선됨)</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', alignItems: 'center' }}>
          <div>
            <p style={{ color: '#a0a0a0', fontSize: '14px', margin: '0 0 8px 0', textAlign: 'center' }}>첫 페이지 (이전 아이콘 항상 표시, 색상만 변경)</p>
            <Pagination theme="dark" currentPage={1} totalPages={10} onPageChange={() => {}} />
          </div>
          <div>
            <p style={{ color: '#a0a0a0', fontSize: '14px', margin: '0 0 8px 0', textAlign: 'center' }}>중간 페이지 (모든 아이콘 활성)</p>
            <Pagination theme="dark" currentPage={5} totalPages={10} onPageChange={() => {}} />
          </div>
          <div>
            <p style={{ color: '#a0a0a0', fontSize: '14px', margin: '0 0 8px 0', textAlign: 'center' }}>마지막 페이지 (다음 아이콘 항상 표시, 색상만 변경)</p>
            <Pagination theme="dark" currentPage={10} totalPages={10} onPageChange={() => {}} />
          </div>
        </div>
      </div>
    </div>
  ),
  parameters: {
    backgrounds: { default: 'dark' },
    docs: {
      description: {
        story: '개선된 Dark theme에서의 모든 variant와 size 조합입니다. 피그마 디자인에 맞춰 색상과 아이콘이 개선되었습니다.',
      },
    },
  },
};

// 인터랙티브 스토리
export const Interactive: Story = {
  render: () => {
    const [currentPage, setCurrentPage] = useState(1);
    const totalPages = 15;

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', alignItems: 'center' }}>
        <div style={{ textAlign: 'center' }}>
          <p style={{ margin: '0 0 8px 0' }}>현재 페이지: {currentPage} / {totalPages}</p>
          <p style={{ margin: 0, fontSize: '14px', color: '#666' }}>페이지 버튼을 클릭해보세요!</p>
        </div>
        <Pagination 
          currentPage={currentPage} 
          totalPages={totalPages} 
          onPageChange={setCurrentPage}
        />
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: '실제로 페이지를 변경할 수 있는 인터랙티브 페이지네이션입니다.',
      },
    },
  },
};

// 다양한 페이지 수 시나리오
export const PageScenarios: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      <h3 style={{ margin: 0 }}>다양한 페이지 수 시나리오</h3>
      
      <div>
        <h4 style={{ margin: '0 0 8px 0' }}>1페이지 (페이지네이션 불필요)</h4>
        <Pagination currentPage={1} totalPages={1} onPageChange={() => {}} />
      </div>
      
      <div>
        <h4 style={{ margin: '0 0 8px 0' }}>3페이지 (모든 페이지 표시)</h4>
        <Pagination currentPage={2} totalPages={3} onPageChange={() => {}} />
      </div>
      
      <div>
        <h4 style={{ margin: '0 0 8px 0' }}>10페이지 (일부 생략)</h4>
        <Pagination currentPage={5} totalPages={10} onPageChange={() => {}} />
      </div>
      
      <div>
        <h4 style={{ margin: '0 0 8px 0' }}>100페이지 (많은 생략)</h4>
        <Pagination currentPage={50} totalPages={100} onPageChange={() => {}} />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: '다양한 페이지 수에 따른 페이지네이션의 동작을 보여줍니다.',
      },
    },
  },
};

// 접근성 테스트
export const AccessibilityTest: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <h3 style={{ margin: 0 }}>접근성 테스트</h3>
      
      <div>
        <h4 style={{ margin: '0 0 8px 0' }}>기본 접근성 속성</h4>
        <Pagination 
          currentPage={3} 
          totalPages={10} 
          onPageChange={() => {}}
        />
        <p style={{ fontSize: '12px', color: '#666', margin: '8px 0 0 0' }}>
          • 각 버튼에 aria-label 적용<br/>
          • 현재 페이지에 aria-current=&quot;page&quot; 적용<br/>
          • 키보드 네비게이션 지원
        </p>
      </div>
      
      <div>
        <h4 style={{ margin: '0 0 8px 0' }}>비활성화 상태</h4>
        <Pagination 
          currentPage={3} 
          totalPages={10} 
          disabled
          onPageChange={() => {}}
        />
        <p style={{ fontSize: '12px', color: '#666', margin: '8px 0 0 0' }}>
          • disabled 속성으로 접근 차단<br/>
          • 시각적 피드백 제공
        </p>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: '접근성 속성들이 적용된 페이지네이션을 테스트할 수 있습니다.',
      },
    },
  },
};

// 다크모드 개선 전후 비교
export const DarkModeComparison: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '40px', padding: '20px', backgroundColor: '#1a1a1a', minHeight: '100vh' }}>
      <div>
        <h2 style={{ color: 'white', margin: '0 0 24px 0' }}>다크모드 페이지네이션 개선 결과</h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px' }}>
          <div>
            <h3 style={{ color: '#a0a0a0', margin: '0 0 16px 0' }}>Primary Variant</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div>
                <p style={{ color: '#666', fontSize: '12px', margin: '0 0 4px 0' }}>일반 상태</p>
                <Pagination theme="dark" variant="primary" currentPage={2} totalPages={5} onPageChange={() => {}} />
              </div>
              <div>
                <p style={{ color: '#666', fontSize: '12px', margin: '0 0 4px 0' }}>첫/마지막 페이지</p>
                <div style={{ display: 'flex', gap: '16px' }}>
                  <Pagination theme="dark" variant="primary" currentPage={1} totalPages={5} onPageChange={() => {}} />
                  <Pagination theme="dark" variant="primary" currentPage={5} totalPages={5} onPageChange={() => {}} />
                </div>
              </div>
            </div>
          </div>
          
          <div>
            <h3 style={{ color: '#a0a0a0', margin: '0 0 16px 0' }}>Secondary Variant</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div>
                <p style={{ color: '#666', fontSize: '12px', margin: '0 0 4px 0' }}>일반 상태</p>
                <Pagination theme="dark" variant="secondary" currentPage={2} totalPages={5} onPageChange={() => {}} />
              </div>
              <div>
                <p style={{ color: '#666', fontSize: '12px', margin: '0 0 4px 0' }}>첫/마지막 페이지</p>
                <div style={{ display: 'flex', gap: '16px' }}>
                  <Pagination theme="dark" variant="secondary" currentPage={1} totalPages={5} onPageChange={() => {}} />
                  <Pagination theme="dark" variant="secondary" currentPage={5} totalPages={5} onPageChange={() => {}} />
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div style={{ marginTop: '32px' }}>
          <h3 style={{ color: '#a0a0a0', margin: '0 0 16px 0' }}>Tertiary Variant</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div>
              <p style={{ color: '#666', fontSize: '12px', margin: '0 0 4px 0' }}>일반 상태 (보더 없음)</p>
              <Pagination theme="dark" variant="tertiary" currentPage={3} totalPages={7} onPageChange={() => {}} />
            </div>
          </div>
        </div>
        
        <div style={{ marginTop: '32px', padding: '16px', backgroundColor: '#2a2a2a', borderRadius: '8px' }}>
          <h4 style={{ color: 'white', margin: '0 0 12px 0' }}>개선 사항</h4>
          <ul style={{ color: '#a0a0a0', fontSize: '14px', margin: 0, paddingLeft: '20px' }}>
            <li>Primary/Tertiary: 활성 버튼이 흰색 배경으로 명확한 대비</li>
            <li>Secondary: 파란색 활성 버튼으로 차별화</li>
            <li>네비게이션 아이콘: 항상 표시되며 비활성 시 색상만 변경 (피그마 디자인 일치)</li>
            <li>전체적인 색상 대비 개선으로 가독성 향상</li>
            <li>피그마 디자인 시스템과 일치하는 색상 팔레트</li>
            <li>아이콘 가시성 개선: 첫/마지막 페이지에서도 아이콘이 항상 보임</li>
          </ul>
        </div>
      </div>
    </div>
  ),
  parameters: {
    backgrounds: { default: 'dark' },
    docs: {
      description: {
        story: '다크모드 페이지네이션의 개선 전후를 비교하고 주요 개선 사항을 보여줍니다.',
      },
    },
  },
};

// 모든 상태 조합 매트릭스
export const StateMatrix: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      <h3 style={{ margin: 0 }}>Pagination State Matrix</h3>
      
      {/* Light Theme */}
      <div>
        <h4 style={{ margin: '0 0 16px 0' }}>Light Theme</h4>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px', maxWidth: '1200px' }}>
          <div><strong>Variant</strong></div>
          <div><strong>Normal</strong></div>
          <div><strong>First Page</strong></div>
          <div><strong>Disabled</strong></div>
          
          <div>Primary</div>
          <Pagination theme="light" variant="primary" currentPage={3} totalPages={10} onPageChange={() => {}} />
          <Pagination theme="light" variant="primary" currentPage={1} totalPages={10} onPageChange={() => {}} />
          <Pagination theme="light" variant="primary" currentPage={3} totalPages={10} disabled onPageChange={() => {}} />
          
          <div>Secondary</div>
          <Pagination theme="light" variant="secondary" currentPage={3} totalPages={10} onPageChange={() => {}} />
          <Pagination theme="light" variant="secondary" currentPage={1} totalPages={10} onPageChange={() => {}} />
          <Pagination theme="light" variant="secondary" currentPage={3} totalPages={10} disabled onPageChange={() => {}} />
          
          <div>Tertiary</div>
          <Pagination theme="light" variant="tertiary" currentPage={3} totalPages={10} onPageChange={() => {}} />
          <Pagination theme="light" variant="tertiary" currentPage={1} totalPages={10} onPageChange={() => {}} />
          <Pagination theme="light" variant="tertiary" currentPage={3} totalPages={10} disabled onPageChange={() => {}} />
        </div>
      </div>

      {/* Dark Theme */}
      <div>
        <h4 style={{ margin: '0 0 16px 0' }}>Dark Theme</h4>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px', maxWidth: '1200px' }}>
          <div><strong>Variant</strong></div>
          <div><strong>Normal</strong></div>
          <div><strong>Last Page</strong></div>
          <div><strong>Disabled</strong></div>
          
          <div>Primary</div>
          <Pagination theme="dark" variant="primary" currentPage={3} totalPages={10} onPageChange={() => {}} />
          <Pagination theme="dark" variant="primary" currentPage={10} totalPages={10} onPageChange={() => {}} />
          <Pagination theme="dark" variant="primary" currentPage={3} totalPages={10} disabled onPageChange={() => {}} />
          
          <div>Secondary</div>
          <Pagination theme="dark" variant="secondary" currentPage={3} totalPages={10} onPageChange={() => {}} />
          <Pagination theme="dark" variant="secondary" currentPage={10} totalPages={10} onPageChange={() => {}} />
          <Pagination theme="dark" variant="secondary" currentPage={3} totalPages={10} disabled onPageChange={() => {}} />
          
          <div>Tertiary</div>
          <Pagination theme="dark" variant="tertiary" currentPage={3} totalPages={10} onPageChange={() => {}} />
          <Pagination theme="dark" variant="tertiary" currentPage={10} totalPages={10} onPageChange={() => {}} />
          <Pagination theme="dark" variant="tertiary" currentPage={3} totalPages={10} disabled onPageChange={() => {}} />
        </div>
      </div>

      {/* Size Variations */}
      <div>
        <h4 style={{ margin: '0 0 16px 0' }}>Size Variations</h4>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', alignItems: 'center' }}>
          <div style={{ textAlign: 'center' }}>
            <p style={{ margin: '0 0 8px 0', fontWeight: 'bold' }}>Small</p>
            <Pagination size="small" currentPage={5} totalPages={20} onPageChange={() => {}} />
          </div>
          <div style={{ textAlign: 'center' }}>
            <p style={{ margin: '0 0 8px 0', fontWeight: 'bold' }}>Medium</p>
            <Pagination size="medium" currentPage={5} totalPages={20} onPageChange={() => {}} />
          </div>
          <div style={{ textAlign: 'center' }}>
            <p style={{ margin: '0 0 8px 0', fontWeight: 'bold' }}>Large</p>
            <Pagination size="large" currentPage={5} totalPages={20} onPageChange={() => {}} />
          </div>
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: '모든 페이지네이션 상태와 조합을 매트릭스 형태로 보여주는 종합 스토리입니다.',
      },
    },
  },
};
