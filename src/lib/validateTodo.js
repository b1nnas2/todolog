import { LIMITS, PRIORITY } from './constants';

/**
 * 폼 값 → { 필드명: 에러메시지 } 객체. 빈 객체면 통과.
 * 순수 함수라서 컴포넌트 밖(lib)에 두고 어디서든 재사용한다.
 */
export function validateTodo(values) {
  const errors = {};
  const title = values.title.trim();

  if (!title) errors.title = '할 일을 입력해주세요.';
  else if (title.length > LIMITS.title) errors.title = `${LIMITS.title}자 이하로 입력해주세요.`;

  if (!PRIORITY[values.priority]) errors.priority = '우선순위를 선택해주세요.';

  // 조건부 검증: 우선순위 "높음"이면 마감일 필수
  if (values.priority === 'high' && !values.due_date) {
    errors.due_date = '우선순위가 높은 일은 마감일을 정해주세요.';
  } else if (values.due_date && Number.isNaN(Date.parse(values.due_date))) {
    errors.due_date = '올바른 날짜가 아닙니다.';
  }

  if (values.memo.length > LIMITS.memo) {
    errors.memo = `메모는 ${LIMITS.memo}자 이하로 입력해주세요.`;
  }
  return errors;
}

export function hasErrors(errors) {
  return Object.keys(errors).length > 0;
}
