import type { Meta, StoryObj } from '@storybook/nextjs';
import { Toggle } from './index';

const meta: Meta<typeof Toggle> = {
  title: 'Commons/Components/Toggle',
  component: Toggle,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Figma 디자인 시스템을 기반으로 한 토글 컴포넌트입니다. 다양한 variant, size, theme을 지원하며 라벨과 체크 상태를 포함합니다.',
      },
    },
    componentSubtitle: '재사용 가능한 토글 컴포넌트',
  },
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div style={{ padding: '20px', minWidth: '200px' }}>
        <Story />
      </div>
    ),
  ],
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['primary', 'secondary', 'tertiary'],
      description: '토글의 스타일 변형',
      table: {
        defaultValue: { summary: 'primary' },
      },
    },
    size: {
      control: { type: 'select' },
      options: ['small', 'medium', 'large'],
      description: '토글의 크기',
      table: {
        defaultValue: { summary: 'medium' },
      },
    },
    theme: {
      control: { type: 'select' },
      options: ['light', 'dark'],
      description: '토글의 테마',
      table: {
        defaultValue: { summary: 'light' },
      },
    },
    label: {
      control: { type: 'text' },
      description: '토글의 라벨 텍스트',
    },
    checked: {
      control: { type: 'boolean' },
      description: '토글의 체크 상태',
      table: {
        defaultValue: { summary: 'false' },
      },
    },
    disabled: {
      control: { type: 'boolean' },
      description: '토글 비활성화 상태',
    },
    onChange: {
      action: 'changed',
      description: '체크 상태 변경 이벤트 핸들러',
    },
  },
  args: {
    checked: false,
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// 기본 스토리
export const Default: Story = {
  args: {
    label: '기본 토글',
  },
};

// Variant 스토리들
export const Primary: Story = {
  args: {
    variant: 'primary',
    label: 'Primary Toggle',
  },
};

export const Secondary: Story = {
  args: {
    variant: 'secondary',
    label: 'Secondary Toggle',
  },
};

export const Tertiary: Story = {
  args: {
    variant: 'tertiary',
    label: 'Tertiary Toggle',
  },
};

// Size 스토리들
export const Small: Story = {
  args: {
    size: 'small',
    label: 'Small Toggle',
  },
};

export const Medium: Story = {
  args: {
    size: 'medium',
    label: 'Medium Toggle',
  },
};

export const Large: Story = {
  args: {
    size: 'large',
    label: 'Large Toggle',
  },
};

// Theme 스토리들
export const LightTheme: Story = {
  args: {
    theme: 'light',
    label: 'Light Theme Toggle',
  },
  parameters: {
    backgrounds: { default: 'light' },
  },
};

export const DarkTheme: Story = {
  args: {
    theme: 'dark',
    label: 'Dark Theme Toggle',
  },
  parameters: {
    backgrounds: { default: 'dark' },
  },
};

// 상태 스토리들
export const Checked: Story = {
  args: {
    label: '체크된 토글',
    checked: true,
  },
};

export const Unchecked: Story = {
  args: {
    label: '체크되지 않은 토글',
    checked: false,
  },
};

export const WithLabel: Story = {
  args: {
    label: '알림 설정',
    checked: true,
  },
};

export const WithoutLabel: Story = {
  args: {
    checked: false,
  },
};

export const Disabled: Story = {
  args: {
    label: '비활성화된 토글',
    disabled: true,
  },
};

export const DisabledChecked: Story = {
  args: {
    label: '비활성화된 체크 토글',
    checked: true,
    disabled: true,
  },
};

// 모든 Variant 조합 스토리
export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', width: '200px' }}>
      <Toggle variant="primary" label="Primary" />
      <Toggle variant="secondary" label="Secondary" />
      <Toggle variant="tertiary" label="Tertiary" />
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
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', width: '200px' }}>
      <Toggle size="small" label="Small" />
      <Toggle size="medium" label="Medium" />
      <Toggle size="large" label="Large" />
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
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px', width: '250px' }}>
      <div>
        <h3 style={{ margin: '0 0 16px 0' }}>Light Theme - All Variants</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <Toggle theme="light" variant="primary" label="Primary" />
          <Toggle theme="light" variant="secondary" label="Secondary" />
          <Toggle theme="light" variant="tertiary" label="Tertiary" />
        </div>
      </div>
      <div>
        <h3 style={{ margin: '0 0 16px 0' }}>Light Theme - All Sizes</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <Toggle theme="light" size="small" label="Small" />
          <Toggle theme="light" size="medium" label="Medium" />
          <Toggle theme="light" size="large" label="Large" />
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
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px', width: '250px' }}>
      <div>
        <h3 style={{ margin: '0 0 16px 0', color: 'white' }}>Dark Theme - All Variants</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <Toggle theme="dark" variant="primary" label="Primary" />
          <Toggle theme="dark" variant="secondary" label="Secondary" />
          <Toggle theme="dark" variant="tertiary" label="Tertiary" />
        </div>
      </div>
      <div>
        <h3 style={{ margin: '0 0 16px 0', color: 'white' }}>Dark Theme - All Sizes</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <Toggle theme="dark" size="small" label="Small" />
          <Toggle theme="dark" size="medium" label="Medium" />
          <Toggle theme="dark" size="large" label="Large" />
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

// 토글 기능 예시 스토리
export const ToggleExample: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', width: '300px' }}>
      <h3 style={{ margin: 0 }}>토글 기능 예시</h3>
      <Toggle 
        label="알림 설정" 
        onChange={(checked) => alert(`알림 ${checked ? '켜짐' : '꺼짐'}`)}
      />
      <Toggle 
        label="다크 모드" 
        onChange={(checked) => alert(`다크 모드 ${checked ? '활성화' : '비활성화'}`)}
      />
      <Toggle 
        label="자동 저장" 
        checked={true}
        onChange={(checked) => alert(`자동 저장 ${checked ? '켜짐' : '꺼짐'}`)}
      />
      <Toggle 
        label="위치 정보 사용" 
        size="large"
        onChange={(checked) => alert(`위치 정보 ${checked ? '허용' : '거부'}`)}
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: '실제 설정에서 사용되는 토글들의 예시입니다.',
      },
    },
  },
};

// 접근성 테스트
export const AccessibilityTest: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', width: '300px' }}>
      <h3 style={{ margin: 0 }}>접근성 테스트</h3>
      <Toggle 
        label="기본 라벨 연결"
        onChange={(checked) => console.log('기본 토글:', checked)}
      />
      <Toggle 
        label="비활성화된 토글"
        disabled
      />
      <Toggle 
        label="키보드 접근성"
        onChange={(checked) => alert(`키보드로 토글: ${checked ? '켜짐' : '꺼짐'}`)}
      />
      <Toggle 
        label="스크린 리더 지원"
        checked={true}
        onChange={(checked) => console.log('스크린 리더 토글:', checked)}
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: '접근성 속성들이 적용된 토글들을 테스트할 수 있습니다.',
      },
    },
  },
};

// 인터랙티브 기능 테스트
export const InteractiveFeatures: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', width: '300px' }}>
      <h3 style={{ margin: 0 }}>인터랙티브 기능</h3>
      <Toggle 
        label="클릭으로 토글"
        onChange={(checked) => alert(`클릭 토글: ${checked ? '켜짐' : '꺼짐'}`)}
      />
      <Toggle 
        label="스페이스바로 토글"
        onChange={(checked) => alert(`스페이스바 토글: ${checked ? '켜짐' : '꺼짐'}`)}
      />
      <Toggle 
        label="실시간 상태 변경"
        onChange={(checked) => console.log(`실시간 변경: ${checked}`)}
      />
      <Toggle 
        label="애니메이션 테스트"
        checked={false}
        onChange={(checked) => alert(`애니메이션과 함께 ${checked ? '켜짐' : '꺼짐'}`)}
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: '토글 컴포넌트의 다양한 인터랙티브 기능들을 테스트할 수 있습니다.',
      },
    },
  },
};

// 모든 상태 조합 매트릭스
export const StateMatrix: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      <h3 style={{ margin: 0 }}>Toggle State Matrix</h3>
      
      {/* Light Theme */}
      <div>
        <h4 style={{ margin: '0 0 16px 0' }}>Light Theme</h4>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '24px', maxWidth: '1000px' }}>
          <div><strong>Variant</strong></div>
          <div><strong>Unchecked</strong></div>
          <div><strong>Checked</strong></div>
          <div><strong>Disabled</strong></div>
          <div><strong>Disabled Checked</strong></div>
          
          <div>Primary</div>
          <Toggle theme="light" variant="primary" label="Primary" checked={false} />
          <Toggle theme="light" variant="primary" label="Primary" checked={true} />
          <Toggle theme="light" variant="primary" label="Primary" disabled />
          <Toggle theme="light" variant="primary" label="Primary" checked={true} disabled />
          
          <div>Secondary</div>
          <Toggle theme="light" variant="secondary" label="Secondary" checked={false} />
          <Toggle theme="light" variant="secondary" label="Secondary" checked={true} />
          <Toggle theme="light" variant="secondary" label="Secondary" disabled />
          <Toggle theme="light" variant="secondary" label="Secondary" checked={true} disabled />
          
          <div>Tertiary</div>
          <Toggle theme="light" variant="tertiary" label="Tertiary" checked={false} />
          <Toggle theme="light" variant="tertiary" label="Tertiary" checked={true} />
          <Toggle theme="light" variant="tertiary" label="Tertiary" disabled />
          <Toggle theme="light" variant="tertiary" label="Tertiary" checked={true} disabled />
        </div>
      </div>

      {/* Dark Theme */}
      <div>
        <h4 style={{ margin: '0 0 16px 0' }}>Dark Theme</h4>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '24px', maxWidth: '1000px' }}>
          <div><strong>Variant</strong></div>
          <div><strong>Unchecked</strong></div>
          <div><strong>Checked</strong></div>
          <div><strong>Disabled</strong></div>
          <div><strong>Disabled Checked</strong></div>
          
          <div>Primary</div>
          <Toggle theme="dark" variant="primary" label="Primary" checked={false} />
          <Toggle theme="dark" variant="primary" label="Primary" checked={true} />
          <Toggle theme="dark" variant="primary" label="Primary" disabled />
          <Toggle theme="dark" variant="primary" label="Primary" checked={true} disabled />
          
          <div>Secondary</div>
          <Toggle theme="dark" variant="secondary" label="Secondary" checked={false} />
          <Toggle theme="dark" variant="secondary" label="Secondary" checked={true} />
          <Toggle theme="dark" variant="secondary" label="Secondary" disabled />
          <Toggle theme="dark" variant="secondary" label="Secondary" checked={true} disabled />
          
          <div>Tertiary</div>
          <Toggle theme="dark" variant="tertiary" label="Tertiary" checked={false} />
          <Toggle theme="dark" variant="tertiary" label="Tertiary" checked={true} />
          <Toggle theme="dark" variant="tertiary" label="Tertiary" disabled />
          <Toggle theme="dark" variant="tertiary" label="Tertiary" checked={true} disabled />
        </div>
      </div>

      {/* Size Variations */}
      <div>
        <h4 style={{ margin: '0 0 16px 0' }}>Size Variations</h4>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px', maxWidth: '800px' }}>
          <div><strong>Size</strong></div>
          <div><strong>Unchecked</strong></div>
          <div><strong>Checked</strong></div>
          <div><strong>Disabled</strong></div>
          
          <div>Small</div>
          <Toggle size="small" label="Small" checked={false} />
          <Toggle size="small" label="Small" checked={true} />
          <Toggle size="small" label="Small" disabled />
          
          <div>Medium</div>
          <Toggle size="medium" label="Medium" checked={false} />
          <Toggle size="medium" label="Medium" checked={true} />
          <Toggle size="medium" label="Medium" disabled />
          
          <div>Large</div>
          <Toggle size="large" label="Large" checked={false} />
          <Toggle size="large" label="Large" checked={true} />
          <Toggle size="large" label="Large" disabled />
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: '모든 토글 상태와 조합을 매트릭스 형태로 보여주는 종합 스토리입니다.',
      },
    },
  },
};
