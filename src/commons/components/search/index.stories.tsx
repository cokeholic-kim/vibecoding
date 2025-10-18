import type { Meta, StoryObj } from '@storybook/nextjs';
import { Search } from './index';

const meta: Meta<typeof Search> = {
  title: 'Commons/Components/Search',
  component: Search,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Figma 디자인 시스템을 기반으로 한 검색 컴포넌트입니다. 다양한 variant, size, theme을 지원하며 검색 아이콘, 클리어 버튼, 라벨, 에러 메시지, 도움말 텍스트를 포함합니다.',
      },
    },
    componentSubtitle: '재사용 가능한 검색 컴포넌트',
  },
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div style={{ padding: '20px', minWidth: '300px' }}>
        <Story />
      </div>
    ),
  ],
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['primary', 'secondary', 'tertiary'],
      description: '검색 필드의 스타일 변형',
      table: {
        defaultValue: { summary: 'primary' },
      },
    },
    size: {
      control: { type: 'select' },
      options: ['small', 'medium', 'large'],
      description: '검색 필드의 크기',
      table: {
        defaultValue: { summary: 'medium' },
      },
    },
    theme: {
      control: { type: 'select' },
      options: ['light', 'dark'],
      description: '검색 필드의 테마',
      table: {
        defaultValue: { summary: 'light' },
      },
    },
    label: {
      control: { type: 'text' },
      description: '검색 필드의 라벨 텍스트',
    },
    placeholder: {
      control: { type: 'text' },
      description: '검색 필드의 플레이스홀더 텍스트',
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
      description: '검색 필드 비활성화 상태',
    },
    value: {
      control: { type: 'text' },
      description: '검색 필드의 값',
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
    placeholder: '검색어를 입력하세요',
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// 기본 스토리
export const Default: Story = {
  args: {
    placeholder: '기본 검색 필드',
  },
};

// Variant 스토리들
export const Primary: Story = {
  args: {
    variant: 'primary',
    label: 'Primary Search',
    placeholder: 'Primary 스타일 검색',
  },
};

export const Secondary: Story = {
  args: {
    variant: 'secondary',
    label: 'Secondary Search',
    placeholder: 'Secondary 스타일 검색',
  },
};

export const Tertiary: Story = {
  args: {
    variant: 'tertiary',
    label: 'Tertiary Search',
    placeholder: 'Tertiary 스타일 검색',
  },
};

// Size 스토리들
export const Small: Story = {
  args: {
    size: 'small',
    label: 'Small Search',
    placeholder: 'Small 크기 검색',
  },
};

export const Medium: Story = {
  args: {
    size: 'medium',
    label: 'Medium Search',
    placeholder: 'Medium 크기 검색',
  },
};

export const Large: Story = {
  args: {
    size: 'large',
    label: 'Large Search',
    placeholder: 'Large 크기 검색',
  },
};

// Theme 스토리들
export const LightTheme: Story = {
  args: {
    theme: 'light',
    label: 'Light Theme Search',
    placeholder: 'Light 테마 검색',
  },
  parameters: {
    backgrounds: { default: 'light' },
  },
};

export const DarkTheme: Story = {
  args: {
    theme: 'dark',
    label: 'Dark Theme Search',
    placeholder: 'Dark 테마 검색',
  },
  parameters: {
    backgrounds: { default: 'dark' },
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

export const WithoutClearButton: Story = {
  args: {
    label: '클리어 버튼 없음',
    placeholder: '클리어 버튼이 표시되지 않습니다',
    value: '검색어 예시',
    showClearButton: false,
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

export const DisabledWithValue: Story = {
  args: {
    label: '읽기 전용 검색',
    value: '고정된 검색어',
    disabled: true,
  },
};

// 모든 Variant 조합 스토리
export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', width: '300px' }}>
      <Search variant="primary" label="Primary" placeholder="Primary 검색" />
      <Search variant="secondary" label="Secondary" placeholder="Secondary 검색" />
      <Search variant="tertiary" label="Tertiary" placeholder="Tertiary 검색" />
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
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', width: '300px' }}>
      <Search size="small" label="Small" placeholder="Small 크기" />
      <Search size="medium" label="Medium" placeholder="Medium 크기" />
      <Search size="large" label="Large" placeholder="Large 크기" />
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
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px', width: '300px' }}>
      <div>
        <h3 style={{ margin: '0 0 16px 0' }}>Light Theme - All Variants</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <Search theme="light" variant="primary" label="Primary" placeholder="Primary 검색" />
          <Search theme="light" variant="secondary" label="Secondary" placeholder="Secondary 검색" />
          <Search theme="light" variant="tertiary" label="Tertiary" placeholder="Tertiary 검색" />
        </div>
      </div>
      <div>
        <h3 style={{ margin: '0 0 16px 0' }}>Light Theme - All Sizes</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <Search theme="light" size="small" label="Small" placeholder="Small 크기" />
          <Search theme="light" size="medium" label="Medium" placeholder="Medium 크기" />
          <Search theme="light" size="large" label="Large" placeholder="Large 크기" />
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
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px', width: '300px' }}>
      <div>
        <h3 style={{ margin: '0 0 16px 0', color: 'white' }}>Dark Theme - All Variants</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <Search theme="dark" variant="primary" label="Primary" placeholder="Primary 검색" />
          <Search theme="dark" variant="secondary" label="Secondary" placeholder="Secondary 검색" />
          <Search theme="dark" variant="tertiary" label="Tertiary" placeholder="Tertiary 검색" />
        </div>
      </div>
      <div>
        <h3 style={{ margin: '0 0 16px 0', color: 'white' }}>Dark Theme - All Sizes</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <Search theme="dark" size="small" label="Small" placeholder="Small 크기" />
          <Search theme="dark" size="medium" label="Medium" placeholder="Medium 크기" />
          <Search theme="dark" size="large" label="Large" placeholder="Large 크기" />
        </div>
      </div>
    </div>
  ),
  parameters: {
    backgrounds: { default: 'dark' },
    docs: {
      description: {
        story: 'Dark theme에서의 모든 variant와 size 조합입니다.',
      },
    },
  },
};

// 검색 기능 예시 스토리
export const SearchExample: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', width: '400px' }}>
      <h3 style={{ margin: 0 }}>검색 기능 예시</h3>
      <Search 
        label="상품 검색" 
        placeholder="상품명을 입력하세요"
        helperText="Enter 키를 누르거나 검색 아이콘을 클릭하세요"
        onSearch={(value) => alert(`검색어: ${value}`)}
        onClear={() => alert('검색어가 지워졌습니다')}
      />
      <Search 
        label="사용자 검색" 
        placeholder="사용자명 또는 이메일"
        helperText="최소 2자 이상 입력해주세요"
        onSearch={(value) => alert(`사용자 검색: ${value}`)}
      />
      <Search 
        label="태그 검색" 
        placeholder="#태그명"
        helperText="# 없이 입력해도 됩니다"
        onSearch={(value) => alert(`태그 검색: ${value}`)}
      />
      <Search 
        label="위치 검색" 
        placeholder="도시명 또는 주소"
        size="large"
        onSearch={(value) => alert(`위치 검색: ${value}`)}
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: '실제 검색 기능에서 사용되는 검색 필드들의 예시입니다.',
      },
    },
  },
};

// 아이콘 및 버튼 조합 스토리
export const IconAndButtonCombinations: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', width: '350px' }}>
      <h3 style={{ margin: 0 }}>아이콘 및 버튼 조합</h3>
      <Search 
        label="검색 아이콘 + 클리어 버튼"
        placeholder="둘 다 표시"
        value="검색어"
        showSearchIcon={true}
        showClearButton={true}
        onSearch={(value) => alert(`검색: ${value}`)}
        onClear={() => alert('지워짐')}
      />
      <Search 
        label="검색 아이콘만"
        placeholder="클리어 버튼 없음"
        value="검색어"
        showSearchIcon={true}
        showClearButton={false}
        onSearch={(value) => alert(`검색: ${value}`)}
      />
      <Search 
        label="클리어 버튼만"
        placeholder="검색 아이콘 없음"
        value="검색어"
        showSearchIcon={false}
        showClearButton={true}
        onClear={() => alert('지워짐')}
      />
      <Search 
        label="아이콘/버튼 없음"
        placeholder="순수 입력 필드"
        showSearchIcon={false}
        showClearButton={false}
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: '검색 아이콘과 클리어 버튼의 다양한 조합을 보여줍니다.',
      },
    },
  },
};

// 에러 상태 모음
export const ErrorStates: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', width: '350px' }}>
      <h3 style={{ margin: 0 }}>다양한 에러 상태</h3>
      <Search 
        label="필수 검색어" 
        placeholder="검색어를 입력하세요"
        error="검색어를 입력해주세요"
      />
      <Search 
        label="최소 길이 제한" 
        value="a"
        error="검색어는 최소 2자 이상 입력해주세요"
      />
      <Search 
        label="특수문자 제한" 
        value="검색@#$"
        error="특수문자는 사용할 수 없습니다"
      />
      <Search 
        label="검색 결과 없음" 
        value="존재하지않는검색어"
        error="검색 결과가 없습니다. 다른 키워드를 시도해보세요"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: '다양한 에러 상태를 보여주는 스토리입니다.',
      },
    },
  },
};

// 접근성 테스트
export const AccessibilityTest: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', width: '400px' }}>
      <h3 style={{ margin: 0 }}>접근성 테스트</h3>
      <Search 
        label="기본 라벨 연결"
        placeholder="라벨과 연결된 검색"
        helperText="이 검색 필드는 라벨과 올바르게 연결되어 있습니다"
      />
      <Search 
        label="에러가 있는 검색"
        placeholder="에러 상태 검색"
        error="이 검색 필드에는 에러가 있습니다"
        aria-describedby="custom-error-id"
      />
      <Search 
        label="비활성화된 검색"
        placeholder="접근할 수 없는 검색"
        disabled
        helperText="이 검색 필드는 현재 비활성화되어 있습니다"
      />
      <Search 
        label="필수 검색 표시"
        placeholder="필수 검색 필드"
        required
        helperText="* 표시는 필수 입력을 의미합니다"
      />
      <Search 
        label="키보드 접근성"
        placeholder="Tab과 Enter 키 사용 가능"
        helperText="Tab으로 이동, Enter로 검색, Escape로 클리어"
        onSearch={(value) => alert(`키보드 검색: ${value}`)}
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: '접근성 속성들이 적용된 검색 필드들을 테스트할 수 있습니다.',
      },
    },
  },
};

// 인터랙티브 기능 테스트
export const InteractiveFeatures: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', width: '400px' }}>
      <h3 style={{ margin: 0 }}>인터랙티브 기능</h3>
      <Search 
        label="Enter 키 검색"
        placeholder="Enter 키를 눌러보세요"
        helperText="Enter 키를 누르면 검색이 실행됩니다"
        onSearch={(value) => alert(`Enter 검색: ${value}`)}
      />
      <Search 
        label="검색 아이콘 클릭"
        placeholder="검색 아이콘을 클릭해보세요"
        helperText="검색 아이콘을 클릭하면 검색이 실행됩니다"
        onSearch={(value) => alert(`아이콘 검색: ${value}`)}
      />
      <Search 
        label="실시간 변경 감지"
        placeholder="입력하면 실시간으로 감지됩니다"
        helperText="입력할 때마다 onChange 이벤트가 발생합니다"
        onChange={(value) => console.log(`실시간 변경: ${value}`)}
      />
      <Search 
        label="클리어 버튼 테스트"
        placeholder="텍스트를 입력한 후 X 버튼을 클릭하세요"
        helperText="클리어 버튼을 클릭하면 입력이 지워집니다"
        onClear={() => alert('검색어가 지워졌습니다!')}
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: '검색 컴포넌트의 다양한 인터랙티브 기능들을 테스트할 수 있습니다.',
      },
    },
  },
};

// 모든 상태 조합 매트릭스
export const StateMatrix: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      <h3 style={{ margin: 0 }}>Search State Matrix</h3>
      
      {/* Light Theme */}
      <div>
        <h4 style={{ margin: '0 0 16px 0' }}>Light Theme</h4>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px', maxWidth: '1200px' }}>
          <div><strong>Variant</strong></div>
          <div><strong>Normal</strong></div>
          <div><strong>With Error</strong></div>
          <div><strong>Disabled</strong></div>
          
          <div>Primary</div>
          <Search theme="light" variant="primary" label="Primary" placeholder="Normal" />
          <Search theme="light" variant="primary" label="Primary" placeholder="Error" error="에러 메시지" />
          <Search theme="light" variant="primary" label="Primary" placeholder="Disabled" disabled />
          
          <div>Secondary</div>
          <Search theme="light" variant="secondary" label="Secondary" placeholder="Normal" />
          <Search theme="light" variant="secondary" label="Secondary" placeholder="Error" error="에러 메시지" />
          <Search theme="light" variant="secondary" label="Secondary" placeholder="Disabled" disabled />
          
          <div>Tertiary</div>
          <Search theme="light" variant="tertiary" label="Tertiary" placeholder="Normal" />
          <Search theme="light" variant="tertiary" label="Tertiary" placeholder="Error" error="에러 메시지" />
          <Search theme="light" variant="tertiary" label="Tertiary" placeholder="Disabled" disabled />
        </div>
      </div>

      {/* Dark Theme */}
      <div>
        <h4 style={{ margin: '0 0 16px 0' }}>Dark Theme</h4>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px', maxWidth: '1200px' }}>
          <div><strong>Variant</strong></div>
          <div><strong>Normal</strong></div>
          <div><strong>With Error</strong></div>
          <div><strong>Disabled</strong></div>
          
          <div>Primary</div>
          <Search theme="dark" variant="primary" label="Primary" placeholder="Normal" />
          <Search theme="dark" variant="primary" label="Primary" placeholder="Error" error="에러 메시지" />
          <Search theme="dark" variant="primary" label="Primary" placeholder="Disabled" disabled />
          
          <div>Secondary</div>
          <Search theme="dark" variant="secondary" label="Secondary" placeholder="Normal" />
          <Search theme="dark" variant="secondary" label="Secondary" placeholder="Error" error="에러 메시지" />
          <Search theme="dark" variant="secondary" label="Secondary" placeholder="Disabled" disabled />
          
          <div>Tertiary</div>
          <Search theme="dark" variant="tertiary" label="Tertiary" placeholder="Normal" />
          <Search theme="dark" variant="tertiary" label="Tertiary" placeholder="Error" error="에러 메시지" />
          <Search theme="dark" variant="tertiary" label="Tertiary" placeholder="Disabled" disabled />
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: '모든 검색 필드 상태와 조합을 매트릭스 형태로 보여주는 종합 스토리입니다.',
      },
    },
  },
};
