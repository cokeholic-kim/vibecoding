import type { Meta, StoryObj } from '@storybook/nextjs';
import { Button } from './index';

const meta: Meta<typeof Button> = {
  title: 'Commons/Components/Button',
  component: Button,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Figma 디자인 시스템을 기반으로 한 버튼 컴포넌트입니다. 다양한 variant, size, theme을 지원합니다.',
      },
    },
    componentSubtitle: '재사용 가능한 버튼 컴포넌트',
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
      description: '버튼의 스타일 변형',
      table: {
        defaultValue: { summary: 'primary' },
      },
    },
    size: {
      control: { type: 'select' },
      options: ['small', 'medium', 'large'],
      description: '버튼의 크기',
      table: {
        defaultValue: { summary: 'medium' },
      },
    },
    theme: {
      control: { type: 'select' },
      options: ['light', 'dark'],
      description: '버튼의 테마',
      table: {
        defaultValue: { summary: 'light' },
      },
    },
    disabled: {
      control: { type: 'boolean' },
      description: '버튼 비활성화 상태',
    },
    children: {
      control: { type: 'text' },
      description: '버튼 내부 텍스트',
    },
    onClick: {
      action: 'clicked',
      description: '클릭 이벤트 핸들러',
    },
  },
  args: {
    children: '버튼',
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// 기본 스토리
export const Default: Story = {
  args: {
    children: '기본 버튼',
  },
};

// Variant 스토리들
export const Primary: Story = {
  args: {
    variant: 'primary',
    children: 'Primary 버튼',
  },
};

export const Secondary: Story = {
  args: {
    variant: 'secondary',
    children: 'Secondary 버튼',
  },
};

export const Tertiary: Story = {
  args: {
    variant: 'tertiary',
    children: 'Tertiary 버튼',
  },
};

// Size 스토리들
export const Small: Story = {
  args: {
    size: 'small',
    children: 'Small 버튼',
  },
};

export const Medium: Story = {
  args: {
    size: 'medium',
    children: 'Medium 버튼',
  },
};

export const Large: Story = {
  args: {
    size: 'large',
    children: 'Large 버튼',
  },
};

// Theme 스토리들
export const LightTheme: Story = {
  args: {
    theme: 'light',
    children: 'Light Theme',
  },
  parameters: {
    backgrounds: { default: 'light' },
  },
};

export const DarkTheme: Story = {
  args: {
    theme: 'dark',
    children: 'Dark Theme',
  },
  parameters: {
    backgrounds: { default: 'dark' },
  },
};

// Disabled 스토리들
export const Disabled: Story = {
  args: {
    disabled: true,
    children: 'Disabled 버튼',
  },
};

export const DisabledPrimary: Story = {
  args: {
    variant: 'primary',
    disabled: true,
    children: 'Disabled Primary',
  },
};

export const DisabledSecondary: Story = {
  args: {
    variant: 'secondary',
    disabled: true,
    children: 'Disabled Secondary',
  },
};

export const DisabledTertiary: Story = {
  args: {
    variant: 'tertiary',
    disabled: true,
    children: 'Disabled Tertiary',
  },
};

// 모든 Variant 조합 스토리
export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="tertiary">Tertiary</Button>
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
    <div style={{ display: 'flex', gap: '16px', alignItems: 'center', flexWrap: 'wrap' }}>
      <Button size="small">Small</Button>
      <Button size="medium">Medium</Button>
      <Button size="large">Large</Button>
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
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
        <h3 style={{ width: '100%', margin: 0 }}>Light Theme - All Variants</h3>
        <Button theme="light" variant="primary">Primary</Button>
        <Button theme="light" variant="secondary">Secondary</Button>
        <Button theme="light" variant="tertiary">Tertiary</Button>
      </div>
      <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
        <h3 style={{ width: '100%', margin: 0 }}>Light Theme - All Sizes</h3>
        <Button theme="light" size="small">Small</Button>
        <Button theme="light" size="medium">Medium</Button>
        <Button theme="light" size="large">Large</Button>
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
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
        <h3 style={{ width: '100%', margin: 0, color: 'white' }}>Dark Theme - All Variants</h3>
        <Button theme="dark" variant="primary">Primary</Button>
        <Button theme="dark" variant="secondary">Secondary</Button>
        <Button theme="dark" variant="tertiary">Tertiary</Button>
      </div>
      <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
        <h3 style={{ width: '100%', margin: 0, color: 'white' }}>Dark Theme - All Sizes</h3>
        <Button theme="dark" size="small">Small</Button>
        <Button theme="dark" size="medium">Medium</Button>
        <Button theme="dark" size="large">Large</Button>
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

// Interactive 스토리
export const Interactive: Story = {
  args: {
    children: '클릭해보세요!',
    onClick: () => alert('버튼이 클릭되었습니다!'),
  },
  parameters: {
    docs: {
      description: {
        story: '클릭 이벤트가 있는 인터랙티브 버튼입니다.',
      },
    },
  },
};

// 긴 텍스트 테스트
export const LongText: Story = {
  args: {
    children: '매우 긴 텍스트를 가진 버튼입니다',
  },
  parameters: {
    docs: {
      description: {
        story: '긴 텍스트가 있을 때의 버튼 레이아웃을 확인할 수 있습니다.',
      },
    },
  },
};

// 접근성 테스트
export const AccessibilityTest: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <h3 style={{ margin: 0 }}>접근성 테스트</h3>
      <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
        <Button aria-label="홈으로 이동">홈</Button>
        <Button disabled aria-describedby="disabled-help">
          비활성화됨
        </Button>
        <Button type="submit">제출</Button>
        <Button type="button" role="button">
          일반 버튼
        </Button>
      </div>
      <div id="disabled-help" style={{ fontSize: '12px', color: '#666' }}>
        이 버튼은 현재 사용할 수 없습니다.
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: '접근성 속성들이 적용된 버튼들을 테스트할 수 있습니다.',
      },
    },
  },
};

// 모든 상태 조합 매트릭스
export const StateMatrix: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <h3 style={{ margin: 0 }}>Button State Matrix</h3>
      
      {/* Light Theme */}
      <div>
        <h4 style={{ margin: '0 0 16px 0' }}>Light Theme</h4>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', maxWidth: '800px' }}>
          <div><strong>Variant</strong></div>
          <div><strong>Normal</strong></div>
          <div><strong>Disabled</strong></div>
          <div><strong>Small</strong></div>
          
          <div>Primary</div>
          <Button theme="light" variant="primary">Primary</Button>
          <Button theme="light" variant="primary" disabled>Disabled</Button>
          <Button theme="light" variant="primary" size="small">Small</Button>
          
          <div>Secondary</div>
          <Button theme="light" variant="secondary">Secondary</Button>
          <Button theme="light" variant="secondary" disabled>Disabled</Button>
          <Button theme="light" variant="secondary" size="small">Small</Button>
          
          <div>Tertiary</div>
          <Button theme="light" variant="tertiary">Tertiary</Button>
          <Button theme="light" variant="tertiary" disabled>Disabled</Button>
          <Button theme="light" variant="tertiary" size="small">Small</Button>
        </div>
      </div>

      {/* Dark Theme */}
      <div>
        <h4 style={{ margin: '0 0 16px 0' }}>Dark Theme</h4>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', maxWidth: '800px' }}>
          <div><strong>Variant</strong></div>
          <div><strong>Normal</strong></div>
          <div><strong>Disabled</strong></div>
          <div><strong>Small</strong></div>
          
          <div>Primary</div>
          <Button theme="dark" variant="primary">Primary</Button>
          <Button theme="dark" variant="primary" disabled>Disabled</Button>
          <Button theme="dark" variant="primary" size="small">Small</Button>
          
          <div>Secondary</div>
          <Button theme="dark" variant="secondary">Secondary</Button>
          <Button theme="dark" variant="secondary" disabled>Disabled</Button>
          <Button theme="dark" variant="secondary" size="small">Small</Button>
          
          <div>Tertiary</div>
          <Button theme="dark" variant="tertiary">Tertiary</Button>
          <Button theme="dark" variant="tertiary" disabled>Disabled</Button>
          <Button theme="dark" variant="tertiary" size="small">Small</Button>
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: '모든 버튼 상태와 조합을 매트릭스 형태로 보여주는 종합 스토리입니다.',
      },
    },
  },
};
