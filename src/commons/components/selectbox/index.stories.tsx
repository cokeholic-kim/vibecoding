import type { Meta, StoryObj } from '@storybook/nextjs';
import { Selectbox } from './index';

const meta: Meta<typeof Selectbox> = {
  title: 'Commons/Components/Selectbox',
  component: Selectbox,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Figma 디자인 시스템을 기반으로 한 셀렉트박스 컴포넌트입니다. 다양한 variant, size, theme을 지원하며 라벨, 에러 메시지, 도움말 텍스트를 포함합니다.',
      },
    },
    componentSubtitle: '재사용 가능한 셀렉트박스 컴포넌트',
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
      description: '셀렉트박스의 스타일 변형',
      table: {
        defaultValue: { summary: 'primary' },
      },
    },
    size: {
      control: { type: 'select' },
      options: ['small', 'medium', 'large'],
      description: '셀렉트박스의 크기',
      table: {
        defaultValue: { summary: 'medium' },
      },
    },
    theme: {
      control: { type: 'select' },
      options: ['light', 'dark'],
      description: '테마 설정',
      table: {
        defaultValue: { summary: 'light' },
      },
    },
    options: {
      control: { type: 'object' },
      description: '선택 가능한 옵션 목록',
    },
    value: {
      control: { type: 'text' },
      description: '현재 선택된 값',
    },
    placeholder: {
      control: { type: 'text' },
      description: '플레이스홀더 텍스트',
      table: {
        defaultValue: { summary: '선택하세요' },
      },
    },
    label: {
      control: { type: 'text' },
      description: '셀렉트박스 라벨',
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
      description: '비활성화 상태',
      table: {
        defaultValue: { summary: 'false' },
      },
    },
    onChange: {
      action: 'changed',
      description: '값 변경 시 호출되는 콜백 함수',
    },
  },
};

export default meta;
type Story = StoryObj<typeof Selectbox>;

// 기본 옵션 데이터
const defaultOptions = [
  { value: 'option1', label: '옵션 1' },
  { value: 'option2', label: '옵션 2' },
  { value: 'option3', label: '옵션 3' },
  { value: 'option4', label: '옵션 4' },
];

const fruitOptions = [
  { value: 'apple', label: '사과' },
  { value: 'banana', label: '바나나' },
  { value: 'orange', label: '오렌지' },
  { value: 'grape', label: '포도' },
  { value: 'strawberry', label: '딸기' },
];

// 피그마 디자인에 맞는 감정 옵션
const emotionOptions = [
  { value: 'all', label: '전체' },
  { value: 'happy', label: '행복해요' },
  { value: 'sad', label: '슬퍼요' },
  { value: 'surprised', label: '놀랐어요' },
  { value: 'angry', label: '화나요' },
  { value: 'etc', label: '기타' },
];

const cityOptions = [
  { value: 'seoul', label: '서울' },
  { value: 'busan', label: '부산' },
  { value: 'incheon', label: '인천' },
  { value: 'daegu', label: '대구' },
  { value: 'daejeon', label: '대전' },
  { value: 'gwangju', label: '광주' },
  { value: 'ulsan', label: '울산' },
];

const optionsWithDisabled = [
  { value: 'available1', label: '사용 가능한 옵션 1' },
  { value: 'disabled1', label: '비활성화된 옵션 1', disabled: true },
  { value: 'available2', label: '사용 가능한 옵션 2' },
  { value: 'disabled2', label: '비활성화된 옵션 2', disabled: true },
  { value: 'available3', label: '사용 가능한 옵션 3' },
];

// 기본 스토리
export const Default: Story = {
  args: {
    options: defaultOptions,
    placeholder: '옵션을 선택하세요',
  },
};

// 라벨이 있는 셀렉트박스
export const WithLabel: Story = {
  args: {
    options: fruitOptions,
    label: '좋아하는 과일',
    placeholder: '과일을 선택하세요',
  },
};

// 기본값이 설정된 셀렉트박스
export const WithDefaultValue: Story = {
  args: {
    options: cityOptions,
    label: '거주 도시',
    value: 'seoul',
    placeholder: '도시를 선택하세요',
  },
};

// 도움말 텍스트가 있는 셀렉트박스
export const WithHelperText: Story = {
  args: {
    options: fruitOptions,
    label: '선호하는 과일',
    helperText: '가장 좋아하는 과일을 선택해주세요',
    placeholder: '과일을 선택하세요',
  },
};

// 에러 상태의 셀렉트박스
export const WithError: Story = {
  args: {
    options: cityOptions,
    label: '거주 도시',
    error: '도시를 반드시 선택해야 합니다',
    placeholder: '도시를 선택하세요',
  },
};

// 비활성화된 셀렉트박스
export const Disabled: Story = {
  args: {
    options: defaultOptions,
    label: '비활성화된 셀렉트박스',
    disabled: true,
    placeholder: '선택할 수 없습니다',
  },
};

// 일부 옵션이 비활성화된 셀렉트박스
export const WithDisabledOptions: Story = {
  args: {
    options: optionsWithDisabled,
    label: '옵션 선택',
    placeholder: '옵션을 선택하세요',
    helperText: '일부 옵션은 현재 사용할 수 없습니다',
  },
};

// 크기 변형
export const SizeSmall: Story = {
  args: {
    options: fruitOptions,
    label: '작은 크기',
    size: 'small',
    placeholder: '과일을 선택하세요',
  },
};

export const SizeMedium: Story = {
  args: {
    options: fruitOptions,
    label: '중간 크기',
    size: 'medium',
    placeholder: '과일을 선택하세요',
  },
};

export const SizeLarge: Story = {
  args: {
    options: fruitOptions,
    label: '큰 크기',
    size: 'large',
    placeholder: '과일을 선택하세요',
  },
};

// 변형 스타일
export const VariantPrimary: Story = {
  args: {
    options: cityOptions,
    label: 'Primary 변형',
    variant: 'primary',
    placeholder: '도시를 선택하세요',
  },
};

export const VariantSecondary: Story = {
  args: {
    options: cityOptions,
    label: 'Secondary 변형',
    variant: 'secondary',
    placeholder: '도시를 선택하세요',
  },
};

export const VariantTertiary: Story = {
  args: {
    options: cityOptions,
    label: 'Tertiary 변형',
    variant: 'tertiary',
    placeholder: '도시를 선택하세요',
  },
};

// 테마 변형
export const ThemeLight: Story = {
  args: {
    options: fruitOptions,
    label: '라이트 테마',
    theme: 'light',
    placeholder: '과일을 선택하세요',
  },
  parameters: {
    backgrounds: { default: 'light' },
  },
};

export const ThemeDark: Story = {
  args: {
    options: fruitOptions,
    label: '다크 테마',
    theme: 'dark',
    placeholder: '과일을 선택하세요',
  },
  parameters: {
    backgrounds: { default: 'dark' },
  },
};

// 긴 옵션 목록
export const LongOptionsList: Story = {
  args: {
    options: [
      { value: '1', label: '매우 긴 옵션 텍스트 1 - 이것은 텍스트가 길어질 때의 동작을 확인하기 위한 옵션입니다' },
      { value: '2', label: '매우 긴 옵션 텍스트 2 - 텍스트 오버플로우 처리를 확인할 수 있습니다' },
      { value: '3', label: '짧은 옵션' },
      { value: '4', label: '중간 길이의 옵션 텍스트' },
      { value: '5', label: '또 다른 매우 긴 옵션 텍스트 - 드롭다운에서 어떻게 표시되는지 확인해보세요' },
    ],
    label: '긴 옵션 목록',
    placeholder: '옵션을 선택하세요',
  },
};

// 많은 옵션이 있는 스크롤 가능한 드롭다운
export const ScrollableDropdown: Story = {
  args: {
    options: Array.from({ length: 20 }, (_, i) => ({
      value: `option${i + 1}`,
      label: `옵션 ${i + 1}`,
    })),
    label: '스크롤 가능한 드롭다운',
    placeholder: '옵션을 선택하세요',
    helperText: '많은 옵션이 있을 때 스크롤이 가능합니다',
  },
};

// 모든 크기 비교
export const AllSizes: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <Selectbox
        options={fruitOptions}
        label="Small 크기"
        size="small"
        placeholder="과일을 선택하세요"
      />
      <Selectbox
        options={fruitOptions}
        label="Medium 크기"
        size="medium"
        placeholder="과일을 선택하세요"
      />
      <Selectbox
        options={fruitOptions}
        label="Large 크기"
        size="large"
        placeholder="과일을 선택하세요"
      />
    </div>
  ),
};

// 모든 변형 비교
export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <Selectbox
        options={cityOptions}
        label="Primary 변형"
        variant="primary"
        placeholder="도시를 선택하세요"
      />
      <Selectbox
        options={cityOptions}
        label="Secondary 변형"
        variant="secondary"
        placeholder="도시를 선택하세요"
      />
      <Selectbox
        options={cityOptions}
        label="Tertiary 변형"
        variant="tertiary"
        placeholder="도시를 선택하세요"
      />
    </div>
  ),
};

// 상태별 비교
export const AllStates: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <Selectbox
        options={fruitOptions}
        label="기본 상태"
        placeholder="과일을 선택하세요"
      />
      <Selectbox
        options={fruitOptions}
        label="선택된 상태"
        value="apple"
        placeholder="과일을 선택하세요"
      />
      <Selectbox
        options={fruitOptions}
        label="도움말이 있는 상태"
        helperText="가장 좋아하는 과일을 선택해주세요"
        placeholder="과일을 선택하세요"
      />
      <Selectbox
        options={fruitOptions}
        label="에러 상태"
        error="과일을 반드시 선택해야 합니다"
        placeholder="과일을 선택하세요"
      />
      <Selectbox
        options={fruitOptions}
        label="비활성화 상태"
        disabled
        placeholder="선택할 수 없습니다"
      />
    </div>
  ),
};

// 인터랙티브 예제
export const Interactive: Story = {
  args: {
    options: [
      { value: 'react', label: 'React' },
      { value: 'vue', label: 'Vue.js' },
      { value: 'angular', label: 'Angular' },
      { value: 'svelte', label: 'Svelte' },
      { value: 'solid', label: 'SolidJS' },
    ],
    label: '선호하는 프레임워크',
    placeholder: '프레임워크를 선택하세요',
    helperText: '가장 자주 사용하는 프론트엔드 프레임워크를 선택해주세요',
  },
};

// 피그마 디자인 기반 감정 셀렉트박스 (라이트 모드)
export const FigmaEmotionLight: Story = {
  args: {
    options: emotionOptions,
    value: 'all',
    theme: 'light',
    size: 'medium',
    variant: 'primary',
  },
  parameters: {
    backgrounds: { default: 'light' },
  },
};

// 피그마 디자인 기반 감정 셀렉트박스 (다크 모드)
export const FigmaEmotionDark: Story = {
  args: {
    options: emotionOptions,
    value: 'all',
    theme: 'dark',
    size: 'medium',
    variant: 'primary',
  },
  parameters: {
    backgrounds: { default: 'dark' },
  },
};

// 피그마 디자인 비교 (라이트 vs 다크)
export const FigmaDesignComparison: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '40px', alignItems: 'flex-start' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 'bold' }}>라이트 모드</h3>
        <Selectbox
          options={emotionOptions}
          value="all"
          theme="light"
          size="medium"
          variant="primary"
        />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 'bold', color: '#ffffff' }}>다크 모드</h3>
        <div style={{ backgroundColor: '#000000', padding: '20px', borderRadius: '8px' }}>
          <Selectbox
            options={emotionOptions}
            value="all"
            theme="dark"
            size="medium"
            variant="primary"
          />
        </div>
      </div>
    </div>
  ),
  parameters: {
    backgrounds: { default: 'light' },
  },
};

// 개선된 간격 및 호버 효과 테스트
export const ImprovedSpacingAndHover: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px', padding: '20px' }}>
      <div>
        <h3 style={{ margin: '0 0 16px 0', fontSize: '16px', fontWeight: 'bold' }}>
          라이트 모드 - 개선된 간격 및 호버
        </h3>
        <Selectbox
          options={emotionOptions}
          theme="light"
          size="medium"
          variant="primary"
          placeholder="감정을 선택하세요"
        />
      </div>
      <div style={{ backgroundColor: '#000000', padding: '20px', borderRadius: '8px' }}>
        <h3 style={{ margin: '0 0 16px 0', fontSize: '16px', fontWeight: 'bold', color: '#ffffff' }}>
          다크 모드 - 개선된 간격 및 호버
        </h3>
        <Selectbox
          options={emotionOptions}
          theme="dark"
          size="medium"
          variant="primary"
          placeholder="감정을 선택하세요"
        />
      </div>
    </div>
  ),
  parameters: {
    backgrounds: { default: 'light' },
  },
};

// 100% 너비 옵션 테스트 (피그마 정확한 구현)
export const FullWidthOptions: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px', padding: '20px', maxWidth: '300px' }}>
      <div>
        <h3 style={{ margin: '0 0 16px 0', fontSize: '16px', fontWeight: 'bold' }}>
          라이트 모드 - 100% 너비 옵션
        </h3>
        <p style={{ margin: '0 0 16px 0', fontSize: '14px', color: '#666' }}>
          선택된 영역이 드롭다운 전체 너비를 채우는지 확인하세요
        </p>
        <Selectbox
          options={emotionOptions}
          value="all"
          theme="light"
          size="medium"
          variant="primary"
        />
      </div>
      <div style={{ backgroundColor: '#000000', padding: '20px', borderRadius: '8px' }}>
        <h3 style={{ margin: '0 0 16px 0', fontSize: '16px', fontWeight: 'bold', color: '#ffffff' }}>
          다크 모드 - 100% 너비 옵션
        </h3>
        <p style={{ margin: '0 0 16px 0', fontSize: '14px', color: '#ccc' }}>
          선택된 영역이 드롭다운 전체 너비를 채우는지 확인하세요
        </p>
        <Selectbox
          options={emotionOptions}
          value="all"
          theme="dark"
          size="medium"
          variant="primary"
        />
      </div>
    </div>
  ),
  parameters: {
    backgrounds: { default: 'light' },
  },
};
