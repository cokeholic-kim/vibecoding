import type { Meta, StoryObj } from '@storybook/nextjs';
import { Input } from './index';

const meta: Meta<typeof Input> = {
  title: 'Commons/Components/Input',
  component: Input,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Figma 디자인 시스템을 기반으로 한 입력 컴포넌트입니다. 다양한 variant, size, theme을 지원하며 라벨, 에러 메시지, 도움말 텍스트를 포함합니다.',
      },
    },
    componentSubtitle: '재사용 가능한 입력 컴포넌트',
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
      description: '입력 필드의 스타일 변형',
      table: {
        defaultValue: { summary: 'primary' },
      },
    },
    size: {
      control: { type: 'select' },
      options: ['small', 'medium', 'large'],
      description: '입력 필드의 크기',
      table: {
        defaultValue: { summary: 'medium' },
      },
    },
    theme: {
      control: { type: 'select' },
      options: ['light', 'dark'],
      description: '입력 필드의 테마',
      table: {
        defaultValue: { summary: 'light' },
      },
    },
    label: {
      control: { type: 'text' },
      description: '입력 필드의 라벨 텍스트',
    },
    placeholder: {
      control: { type: 'text' },
      description: '입력 필드의 플레이스홀더 텍스트',
    },
    error: {
      control: { type: 'text' },
      description: '에러 메시지',
    },
    helperText: {
      control: { type: 'text' },
      description: '도움말 텍스트',
    },
    disabled: {
      control: { type: 'boolean' },
      description: '입력 필드 비활성화 상태',
    },
    value: {
      control: { type: 'text' },
      description: '입력 필드의 값',
    },
    onChange: {
      action: 'changed',
      description: '값 변경 이벤트 핸들러',
    },
  },
  args: {
    placeholder: '텍스트를 입력하세요',
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// 기본 스토리
export const Default: Story = {
  args: {
    placeholder: '기본 입력 필드',
  },
};

// Variant 스토리들
export const Primary: Story = {
  args: {
    variant: 'primary',
    label: 'Primary Input',
    placeholder: 'Primary 스타일 입력',
  },
};

export const Secondary: Story = {
  args: {
    variant: 'secondary',
    label: 'Secondary Input',
    placeholder: 'Secondary 스타일 입력',
  },
};

export const Tertiary: Story = {
  args: {
    variant: 'tertiary',
    label: 'Tertiary Input',
    placeholder: 'Tertiary 스타일 입력',
  },
};

// Size 스토리들
export const Small: Story = {
  args: {
    size: 'small',
    label: 'Small Input',
    placeholder: 'Small 크기 입력',
  },
};

export const Medium: Story = {
  args: {
    size: 'medium',
    label: 'Medium Input',
    placeholder: 'Medium 크기 입력',
  },
};

export const Large: Story = {
  args: {
    size: 'large',
    label: 'Large Input',
    placeholder: 'Large 크기 입력',
  },
};

// Theme 스토리들
export const LightTheme: Story = {
  args: {
    theme: 'light',
    label: 'Light Theme Input',
    placeholder: 'Light 테마 입력',
  },
  parameters: {
    backgrounds: { default: 'light' },
  },
};

export const DarkTheme: Story = {
  args: {
    theme: 'dark',
    label: 'Dark Theme Input',
    placeholder: 'Dark 테마 입력',
  },
  parameters: {
    backgrounds: { default: 'dark' },
  },
};

// 상태 스토리들
export const WithLabel: Story = {
  args: {
    label: '이름',
    placeholder: '이름을 입력하세요',
  },
};

export const WithHelperText: Story = {
  args: {
    label: '이메일',
    placeholder: 'example@email.com',
    helperText: '유효한 이메일 주소를 입력해주세요',
  },
};

export const WithError: Story = {
  args: {
    label: '비밀번호',
    placeholder: '비밀번호를 입력하세요',
    error: '비밀번호는 최소 8자 이상이어야 합니다',
    value: '123',
  },
};

export const Disabled: Story = {
  args: {
    label: '비활성화된 입력',
    placeholder: '입력할 수 없습니다',
    disabled: true,
  },
};

export const DisabledWithValue: Story = {
  args: {
    label: '읽기 전용',
    value: '수정할 수 없는 값',
    disabled: true,
  },
};

// 모든 Variant 조합 스토리
export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', width: '300px' }}>
      <Input variant="primary" label="Primary" placeholder="Primary 입력" />
      <Input variant="secondary" label="Secondary" placeholder="Secondary 입력" />
      <Input variant="tertiary" label="Tertiary" placeholder="Tertiary 입력" />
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
      <Input size="small" label="Small" placeholder="Small 크기" />
      <Input size="medium" label="Medium" placeholder="Medium 크기" />
      <Input size="large" label="Large" placeholder="Large 크기" />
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
          <Input theme="light" variant="primary" label="Primary" placeholder="Primary 입력" />
          <Input theme="light" variant="secondary" label="Secondary" placeholder="Secondary 입력" />
          <Input theme="light" variant="tertiary" label="Tertiary" placeholder="Tertiary 입력" />
        </div>
      </div>
      <div>
        <h3 style={{ margin: '0 0 16px 0' }}>Light Theme - All Sizes</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <Input theme="light" size="small" label="Small" placeholder="Small 크기" />
          <Input theme="light" size="medium" label="Medium" placeholder="Medium 크기" />
          <Input theme="light" size="large" label="Large" placeholder="Large 크기" />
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
          <Input theme="dark" variant="primary" label="Primary" placeholder="Primary 입력" />
          <Input theme="dark" variant="secondary" label="Secondary" placeholder="Secondary 입력" />
          <Input theme="dark" variant="tertiary" label="Tertiary" placeholder="Tertiary 입력" />
        </div>
      </div>
      <div>
        <h3 style={{ margin: '0 0 16px 0', color: 'white' }}>Dark Theme - All Sizes</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <Input theme="dark" size="small" label="Small" placeholder="Small 크기" />
          <Input theme="dark" size="medium" label="Medium" placeholder="Medium 크기" />
          <Input theme="dark" size="large" label="Large" placeholder="Large 크기" />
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

// 폼 예시 스토리
export const FormExample: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', width: '400px' }}>
      <h3 style={{ margin: 0 }}>회원가입 폼 예시</h3>
      <Input 
        label="이름" 
        placeholder="이름을 입력하세요"
        helperText="실명을 입력해주세요"
      />
      <Input 
        label="이메일" 
        type="email"
        placeholder="example@email.com"
        helperText="로그인 시 사용할 이메일 주소입니다"
      />
      <Input 
        label="비밀번호" 
        type="password"
        placeholder="비밀번호를 입력하세요"
        error="비밀번호는 최소 8자 이상, 영문, 숫자, 특수문자를 포함해야 합니다"
      />
      <Input 
        label="전화번호" 
        type="tel"
        placeholder="010-0000-0000"
        helperText="하이픈(-)을 포함하여 입력해주세요"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: '실제 폼에서 사용되는 입력 필드들의 예시입니다.',
      },
    },
  },
};

// 에러 상태 모음
export const ErrorStates: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', width: '350px' }}>
      <h3 style={{ margin: 0 }}>다양한 에러 상태</h3>
      <Input 
        label="필수 입력" 
        placeholder="필수 입력 필드"
        error="이 필드는 필수입니다"
      />
      <Input 
        label="이메일 형식 오류" 
        type="email"
        value="invalid-email"
        error="올바른 이메일 형식이 아닙니다"
      />
      <Input 
        label="길이 제한 오류" 
        value="abc"
        error="최소 8자 이상 입력해주세요"
      />
      <Input 
        label="중복 확인 오류" 
        value="duplicate@email.com"
        error="이미 사용 중인 이메일입니다"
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
      <Input 
        label="기본 라벨 연결"
        placeholder="라벨과 연결된 입력"
        helperText="이 입력은 라벨과 올바르게 연결되어 있습니다"
      />
      <Input 
        label="에러가 있는 입력"
        placeholder="에러 상태 입력"
        error="이 입력에는 에러가 있습니다"
        aria-describedby="custom-error-id"
      />
      <Input 
        label="비활성화된 입력"
        placeholder="접근할 수 없는 입력"
        disabled
        helperText="이 입력은 현재 비활성화되어 있습니다"
      />
      <Input 
        label="필수 입력 표시"
        placeholder="필수 입력 필드"
        required
        helperText="* 표시는 필수 입력을 의미합니다"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: '접근성 속성들이 적용된 입력 필드들을 테스트할 수 있습니다.',
      },
    },
  },
};

// 입력 타입별 테스트
export const InputTypes: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', width: '350px' }}>
      <h3 style={{ margin: 0 }}>다양한 입력 타입</h3>
      <Input 
        type="text"
        label="텍스트"
        placeholder="일반 텍스트 입력"
      />
      <Input 
        type="email"
        label="이메일"
        placeholder="example@email.com"
      />
      <Input 
        type="password"
        label="비밀번호"
        placeholder="비밀번호 입력"
      />
      <Input 
        type="tel"
        label="전화번호"
        placeholder="010-0000-0000"
      />
      <Input 
        type="url"
        label="웹사이트"
        placeholder="https://example.com"
      />
      <Input 
        type="number"
        label="숫자"
        placeholder="숫자만 입력"
      />
      <Input 
        type="search"
        label="검색"
        placeholder="검색어 입력"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: '다양한 HTML input type을 사용한 입력 필드들입니다.',
      },
    },
  },
};

// 모든 상태 조합 매트릭스
export const StateMatrix: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      <h3 style={{ margin: 0 }}>Input State Matrix</h3>
      
      {/* Light Theme */}
      <div>
        <h4 style={{ margin: '0 0 16px 0' }}>Light Theme</h4>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px', maxWidth: '1200px' }}>
          <div><strong>Variant</strong></div>
          <div><strong>Normal</strong></div>
          <div><strong>With Error</strong></div>
          <div><strong>Disabled</strong></div>
          
          <div>Primary</div>
          <Input theme="light" variant="primary" label="Primary" placeholder="Normal" />
          <Input theme="light" variant="primary" label="Primary" placeholder="Error" error="에러 메시지" />
          <Input theme="light" variant="primary" label="Primary" placeholder="Disabled" disabled />
          
          <div>Secondary</div>
          <Input theme="light" variant="secondary" label="Secondary" placeholder="Normal" />
          <Input theme="light" variant="secondary" label="Secondary" placeholder="Error" error="에러 메시지" />
          <Input theme="light" variant="secondary" label="Secondary" placeholder="Disabled" disabled />
          
          <div>Tertiary</div>
          <Input theme="light" variant="tertiary" label="Tertiary" placeholder="Normal" />
          <Input theme="light" variant="tertiary" label="Tertiary" placeholder="Error" error="에러 메시지" />
          <Input theme="light" variant="tertiary" label="Tertiary" placeholder="Disabled" disabled />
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
          <Input theme="dark" variant="primary" label="Primary" placeholder="Normal" />
          <Input theme="dark" variant="primary" label="Primary" placeholder="Error" error="에러 메시지" />
          <Input theme="dark" variant="primary" label="Primary" placeholder="Disabled" disabled />
          
          <div>Secondary</div>
          <Input theme="dark" variant="secondary" label="Secondary" placeholder="Normal" />
          <Input theme="dark" variant="secondary" label="Secondary" placeholder="Error" error="에러 메시지" />
          <Input theme="dark" variant="secondary" label="Secondary" placeholder="Disabled" disabled />
          
          <div>Tertiary</div>
          <Input theme="dark" variant="tertiary" label="Tertiary" placeholder="Normal" />
          <Input theme="dark" variant="tertiary" label="Tertiary" placeholder="Error" error="에러 메시지" />
          <Input theme="dark" variant="tertiary" label="Tertiary" placeholder="Disabled" disabled />
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: '모든 입력 필드 상태와 조합을 매트릭스 형태로 보여주는 종합 스토리입니다.',
      },
    },
  },
};
