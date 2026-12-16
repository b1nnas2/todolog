export const PRIORITY = {
  high: '높음',
  medium: '보통',
  low: '낮음',
};

export const PRIORITY_OPTIONS = Object.entries(PRIORITY).map(([value, label]) => ({ value, label }));

/** 정렬용: 숫자가 작을수록 중요 */
export const PRIORITY_ORDER = { high: 0, medium: 1, low: 2 };

export const STATUS_TABS = [
  { value: 'all', label: '전체' },
  { value: 'active', label: '할 일' },
  { value: 'done', label: '완료' },
];

export const SORT_OPTIONS = [
  { value: 'newest', label: '최신 등록순' },
  { value: 'due', label: '마감일 빠른 순' },
  { value: 'priority', label: '우선순위 높은 순' },
  { value: 'title', label: '제목 가나다순' },
];

export const EMPTY_TODO = {
  title: '',
  memo: '',
  priority: 'medium',
  due_date: '',
  done: false,
};

export const LIMITS = { title: 100, memo: 1000 };
