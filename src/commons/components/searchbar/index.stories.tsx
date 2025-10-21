import type { Meta, StoryObj } from '@storybook/nextjs';
import { SearchBar } from './index';

const meta: Meta<typeof SearchBar> = {
  title: 'Commons/Components/SearchBar',
  component: SearchBar,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Figma 디자인 시스템을 기반으로 한 검색바 컴포넌트입니다. 피그마 산출물과 동일한 디자인으로 구현되었으며, 라이트/다크 모드, 다양한 variant, size를 지원합니다.',
      },
    },
    componentSubtitle: '피그마 디자인 기반 검색바 컴포넌트',
  },
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div style={{ padding: '20px', minWidth: '400px' }}>
        <Story />
      </div>
    ),
  ],
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['primary', 'secondary', 'tertiary'],
      description: '검색바의 스타일 변형',
      table: {
        defaultValue: { summary: 'primary' },
      },
    },
    size: {
      control: { type: 'select' },
      options: ['small', 'medium', 'large'],
      description: '검색바의 크기',
      table: {
        defaultValue: { summary: 'medium' },
      },
    },
    theme: {
      control: { type: 'select' },
      options: ['light', 'dark'],
      description: '검색바의 테마 (피그마 라이트/다크 모드 기반)',
      table: {
        defaultValue: { summary: 'light' },
      },
    },
    label: {
      control: { type: 'text' },
      description: '검색바의 라벨 텍스트',
    },
    placeholder: {
      control: { type: 'text' },
      description: '검색바의 플레이스홀더 텍스트',
    },
    error: {
      control: { type: 'text' },
      description: '에러 메시지',
    },
    helperText: {
      control: { type: 'text' },
      description: '도움말 텍스트',
    },
    showSearchIcon: {
      control: { type: 'boolean' },
      description: '검색 아이콘 표시 여부',
      table: {
        defaultValue: { summary: 'true' },
      },
    },
    showClearButton: {
      control: { type: 'boolean' },
      description: '클리어 버튼 표시 여부 (값이 있을 때만)',
      table: {
        defaultValue: { summary: 'true' },
      },
    },
    disabled: {
      control: { type: 'boolean' },
      description: '검색바 비활성화 상태',
    },
    value: {
      control: { type: 'text' },
      description: '검색바의 값',
    },
    onChange: {
      action: 'changed',
      description: '값 변경 이벤트 핸들러',
    },
    onSearch: {
      action: 'searched',
      description: '검색 실행 이벤트 핸들러',
    },
    onClear: {
      action: 'cleared',
      description: '클리어 버튼 클릭 이벤트 핸들러',
    },
  },
  args: {
    placeholder: '검색어를 입력해 주세요.',
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// 기본 스토리
export const Default: Story = {
  args: {
    placeholder: '검색어를 입력해 주세요.',
  },
};

// 피그마 디자인 기반 스토리들
export const FigmaLightMode: Story = {
  args: {
    theme: 'light',
    variant: 'primary',
    label: '피그마 라이트 모드',
    placeholder: '검색어를 입력해 주세요.',
  },
  parameters: {
    backgrounds: { default: 'light' },
    docs: {
      description: {
        story: '피그마 라이트 모드 디자인 (노드 ID: 3:1723)을 기반으로 한 검색바입니다.',
      },
    },
  },
};

export const FigmaDarkMode: Story = {
  args: {
    theme: 'dark',
    variant: 'primary',
    label: '피그마 다크 모드',
    placeholder: '검색어를 입력해 주세요.',
  },
  parameters: {
    backgrounds: { default: 'dark' },
    docs: {
      description: {
        story: '피그마 다크 모드 디자인 (노드 ID: 3:3089)을 기반으로 한 검색바입니다.',
      },
    },
  },
};

// Variant 스토리들
export const Primary: Story = {
  args: {
    variant: 'primary',
    label: 'Primary SearchBar',
    placeholder: 'Primary 스타일 검색',
  },
};

export const Secondary: Story = {
  args: {
    variant: 'secondary',
    label: 'Secondary SearchBar',
    placeholder: 'Secondary 스타일 검색',
  },
};

export const Tertiary: Story = {
  args: {
    variant: 'tertiary',
    label: 'Tertiary SearchBar',
    placeholder: 'Tertiary 스타일 검색',
  },
};

// Size 스토리들
export const Small: Story = {
  args: {
    size: 'small',
    label: 'Small SearchBar',
    placeholder: 'Small 크기 검색',
  },
};

export const Medium: Story = {
  args: {
    size: 'medium',
    label: 'Medium SearchBar',
    placeholder: 'Medium 크기 검색',
  },
};

export const Large: Story = {
  args: {
    size: 'large',
    label: 'Large SearchBar',
    placeholder: 'Large 크기 검색',
  },
};

// Theme 비교 스토리
export const ThemeComparison: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px', width: '400px' }}>
      <div>
        <h3 style={{ margin: '0 0 16px 0' }}>Light Theme (피그마 기반)</h3>
        <SearchBar 
          theme="light" 
          variant="primary" 
          label="라이트 모드" 
          placeholder="검색어를 입력해 주세요."
        />
      </div>
      <div style={{ padding: '20px', backgroundColor: '#000000', borderRadius: '8px' }}>
        <h3 style={{ margin: '0 0 16px 0', color: 'white' }}>Dark Theme (피그마 기반)</h3>
        <SearchBar 
          theme="dark" 
          variant="primary" 
          label="다크 모드" 
          placeholder="검색어를 입력해 주세요."
        />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: '피그마 디자인을 기반으로 한 라이트/다크 테마 비교입니다.',
      },
    },
  },
};

// 모든 Variant 조합 스토리
export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', width: '400px' }}>
      <SearchBar variant="primary" label="Primary" placeholder="Primary 검색" />
      <SearchBar variant="secondary" label="Secondary" placeholder="Secondary 검색" />
      <SearchBar variant="tertiary" label="Tertiary" placeholder="Tertiary 검색" />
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
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', width: '400px' }}>
      <SearchBar size="small" label="Small" placeholder="Small 크기" />
      <SearchBar size="medium" label="Medium" placeholder="Medium 크기" />
      <SearchBar size="large" label="Large" placeholder="Large 크기" />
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

// 검색 기능 스토리들
export const WithSearchIcon: Story = {
  args: {
    label: '검색 아이콘 포함',
    placeholder: '검색 아이콘을 클릭하세요',
    showSearchIcon: true,
    onSearch: (value: string) => alert(`검색: ${value}`),
  },
};

export const WithoutSearchIcon: Story = {
  args: {
    label: '검색 아이콘 없음',
    placeholder: 'Enter 키로 검색하세요',
    showSearchIcon: false,
    onSearch: (value: string) => alert(`검색: ${value}`),
  },
};

export const WithClearButton: Story = {
  args: {
    label: '클리어 버튼 포함',
    placeholder: '텍스트를 입력하면 클리어 버튼이 나타납니다',
    value: '검색어 예시',
    showClearButton: true,
    onClear: () => alert('검색어가 지워졌습니다'),
  },
};

// 상태 스토리들
export const WithLabel: Story = {
  args: {
    label: '상품 검색',
    placeholder: '찾고 싶은 상품을 입력하세요',
  },
};

export const WithHelperText: Story = {
  args: {
    label: '키워드 검색',
    placeholder: '검색 키워드 입력',
    helperText: '2자 이상 입력하시면 자동완성이 제공됩니다',
  },
};

export const WithError: Story = {
  args: {
    label: '검색어 입력',
    placeholder: '검색어를 입력하세요',
    error: '검색어는 최소 2자 이상 입력해주세요',
    value: 'a',
  },
};

export const Disabled: Story = {
  args: {
    label: '비활성화된 검색',
    placeholder: '검색할 수 없습니다',
    disabled: true,
  },
};

// 피그마 디자인 매트릭스
export const FigmaDesignMatrix: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      <h3 style={{ margin: 0 }}>피그마 디자인 기반 SearchBar Matrix</h3>
      
      {/* Light Theme */}
      <div>
        <h4 style={{ margin: '0 0 16px 0' }}>Light Theme (피그마 노드: 3:1723)</h4>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px', maxWidth: '1200px' }}>
          <div><strong>Variant</strong></div>
          <div><strong>Normal</strong></div>
          <div><strong>With Error</strong></div>
          <div><strong>Disabled</strong></div>
          
          <div>Primary</div>
          <SearchBar theme="light" variant="primary" label="Primary" placeholder="검색어를 입력해 주세요." />
          <SearchBar theme="light" variant="primary" label="Primary" placeholder="검색어를 입력해 주세요." error="에러 메시지" />
          <SearchBar theme="light" variant="primary" label="Primary" placeholder="검색어를 입력해 주세요." disabled />
          
          <div>Secondary</div>
          <SearchBar theme="light" variant="secondary" label="Secondary" placeholder="검색어를 입력해 주세요." />
          <SearchBar theme="light" variant="secondary" label="Secondary" placeholder="검색어를 입력해 주세요." error="에러 메시지" />
          <SearchBar theme="light" variant="secondary" label="Secondary" placeholder="검색어를 입력해 주세요." disabled />
          
          <div>Tertiary</div>
          <SearchBar theme="light" variant="tertiary" label="Tertiary" placeholder="검색어를 입력해 주세요." />
          <SearchBar theme="light" variant="tertiary" label="Tertiary" placeholder="검색어를 입력해 주세요." error="에러 메시지" />
          <SearchBar theme="light" variant="tertiary" label="Tertiary" placeholder="검색어를 입력해 주세요." disabled />
        </div>
      </div>

      {/* Dark Theme */}
      <div style={{ padding: '20px', backgroundColor: '#000000', borderRadius: '8px' }}>
        <h4 style={{ margin: '0 0 16px 0', color: 'white' }}>Dark Theme (피그마 노드: 3:3089)</h4>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px', maxWidth: '1200px' }}>
          <div style={{ color: 'white' }}><strong>Variant</strong></div>
          <div style={{ color: 'white' }}><strong>Normal</strong></div>
          <div style={{ color: 'white' }}><strong>With Error</strong></div>
          <div style={{ color: 'white' }}><strong>Disabled</strong></div>
          
          <div style={{ color: 'white' }}>Primary</div>
          <SearchBar theme="dark" variant="primary" label="Primary" placeholder="검색어를 입력해 주세요." />
          <SearchBar theme="dark" variant="primary" label="Primary" placeholder="검색어를 입력해 주세요." error="에러 메시지" />
          <SearchBar theme="dark" variant="primary" label="Primary" placeholder="검색어를 입력해 주세요." disabled />
          
          <div style={{ color: 'white' }}>Secondary</div>
          <SearchBar theme="dark" variant="secondary" label="Secondary" placeholder="검색어를 입력해 주세요." />
          <SearchBar theme="dark" variant="secondary" label="Secondary" placeholder="검색어를 입력해 주세요." error="에러 메시지" />
          <SearchBar theme="dark" variant="secondary" label="Secondary" placeholder="검색어를 입력해 주세요." disabled />
          
          <div style={{ color: 'white' }}>Tertiary</div>
          <SearchBar theme="dark" variant="tertiary" label="Tertiary" placeholder="검색어를 입력해 주세요." />
          <SearchBar theme="dark" variant="tertiary" label="Tertiary" placeholder="검색어를 입력해 주세요." error="에러 메시지" />
          <SearchBar theme="dark" variant="tertiary" label="Tertiary" placeholder="검색어를 입력해 주세요." disabled />
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: '피그마 디자인을 기반으로 한 모든 검색바 상태와 조합을 매트릭스 형태로 보여주는 종합 스토리입니다.',
      },
    },
  },
};

// 검색 기능 예시 스토리
export const SearchExample: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', width: '400px' }}>
      <h3 style={{ margin: 0 }}>검색 기능 예시</h3>
      <SearchBar 
        label="상품 검색" 
        placeholder="상품명을 입력하세요"
        helperText="Enter 키를 누르거나 검색 아이콘을 클릭하세요"
        onSearch={(value) => alert(`검색어: ${value}`)}
        onClear={() => alert('검색어가 지워졌습니다')}
      />
      <SearchBar 
        theme="dark"
        label="다크 모드 검색" 
        placeholder="검색어를 입력해 주세요."
        helperText="피그마 다크 모드 디자인 적용"
        onSearch={(value) => alert(`다크 모드 검색: ${value}`)}
      />
      <SearchBar 
        size="large"
        label="대형 검색바" 
        placeholder="큰 크기의 검색바"
        onSearch={(value) => alert(`대형 검색: ${value}`)}
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: '실제 검색 기능에서 사용되는 검색바들의 예시입니다.',
      },
    },
  },
};

// 접근성 테스트
export const AccessibilityTest: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', width: '400px' }}>
      <h3 style={{ margin: 0 }}>접근성 테스트</h3>
      <SearchBar 
        label="기본 라벨 연결"
        placeholder="라벨과 연결된 검색"
        helperText="이 검색바는 라벨과 올바르게 연결되어 있습니다"
      />
      <SearchBar 
        label="에러가 있는 검색"
        placeholder="에러 상태 검색"
        error="이 검색바에는 에러가 있습니다"
        aria-describedby="custom-error-id"
      />
      <SearchBar 
        label="비활성화된 검색"
        placeholder="접근할 수 없는 검색"
        disabled
        helperText="이 검색바는 현재 비활성화되어 있습니다"
      />
      <SearchBar 
        label="키보드 접근성"
        placeholder="Tab과 Enter 키 사용 가능"
        helperText="Tab으로 이동, Enter로 검색, 아이콘 클릭 가능"
        onSearch={(value) => alert(`키보드 검색: ${value}`)}
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: '접근성 속성들이 적용된 검색바들을 테스트할 수 있습니다.',
      },
    },
  },
};
