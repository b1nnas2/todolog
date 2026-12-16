import { useState } from 'react';
import { EMPTY_TODO, LIMITS, PRIORITY_OPTIONS } from '../lib/constants';
import { toErrorMessage } from '../lib/errors';
import { hasErrors, validateTodo } from '../lib/validateTodo';
import Button from './Button';
import Checkbox from './Checkbox';
import Input from './Input';
import Select from './Select';
import TextArea from './TextArea';
import TodoCard from './TodoCard';

/**
 * 등록/수정 공용 폼.
 * - 폼 입력값(values), 건드린 필드(touched), 제출 중(submitting), 서버 에러(submitError)는
 *   이 폼 안에서만 의미가 있으므로 폼이 직접 소유한다.
 * - "저장 후 어디로 이동할지"는 페이지마다 다르므로 onSubmit 으로 부모에게 위임한다.
 * - showDone: 수정 화면에서만 "완료됨" 체크박스를 보여준다.
 */
export default function TodoForm({
  initialValues = EMPTY_TODO,
  onSubmit,
  submitLabel = '저장',
  onCancel,
  showDone = false,
}) {
  const [values, setValues] = useState({
    ...EMPTY_TODO,
    ...initialValues,
    memo: initialValues.memo ?? '',
    due_date: initialValues.due_date ?? '',
  });
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  // 파생 상태: values 로부터 매 렌더 계산(따로 state 로 두지 않음)
  const errors = validateTodo(values);
  const showError = (name) => (touched[name] || submitted ? errors[name] : undefined);

  const setField = (name, value) => setValues((prev) => ({ ...prev, [name]: value }));
  const handleChange = (e) => setField(e.target.name, e.target.value);
  const handleBlur = (e) => setTouched((prev) => ({ ...prev, [e.target.name]: true }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitted(true);
    if (hasErrors(errors)) return; // 검증 실패 → 요청을 보내지 않음

    setSubmitting(true);
    setSubmitError(null);
    try {
      await onSubmit(values);
      // 성공 시 보통 부모가 navigate 하므로 이 컴포넌트는 언마운트된다.
    } catch (err) {
      setSubmitError(toErrorMessage(err));
      setSubmitting(false);
    }
  };

  return (
    <div className="form-layout">
      <form className="card form" onSubmit={handleSubmit} noValidate>
        {submitError && (
          <div className="alert alert-error" role="alert">
            <strong>저장에 실패했습니다.</strong> {submitError}
          </div>
        )}
        {submitted && hasErrors(errors) && (
          <div className="alert alert-warn" role="alert">
            입력값을 확인해주세요. ({Object.keys(errors).length}개 항목)
          </div>
        )}

        <Input
          id="title"
          name="title"
          label="할 일"
          required
          maxLength={LIMITS.title}
          value={values.title}
          onChange={handleChange}
          onBlur={handleBlur}
          error={showError('title')}
          placeholder="예: React 과제 제출하기"
          autoFocus
        />
        <div className="form-row">
          <Select
            id="priority"
            name="priority"
            label="우선순위"
            required
            options={PRIORITY_OPTIONS}
            value={values.priority}
            onChange={handleChange}
            error={showError('priority')}
          />
          <Input
            id="due_date"
            name="due_date"
            type="date"
            label="마감일"
            required={values.priority === 'high'}
            value={values.due_date}
            onChange={handleChange}
            onBlur={handleBlur}
            error={showError('due_date')}
          />
        </div>
        <TextArea
          id="memo"
          name="memo"
          label="메모"
          rows={4}
          maxLength={LIMITS.memo}
          value={values.memo}
          onChange={handleChange}
          onBlur={handleBlur}
          error={showError('memo')}
          placeholder="세부 내용이나 참고할 링크를 적어두세요."
        />
        {showDone && (
          <Checkbox
            id="done"
            checked={values.done}
            onChange={(checked) => setField('done', checked)}
            label="완료한 일로 표시"
            showLabel
          />
        )}

        <div className="form-actions">
          {onCancel && (
            <Button variant="ghost" onClick={onCancel} disabled={submitting}>
              취소
            </Button>
          )}
          <Button type="submit" loading={submitting} loadingText="저장 중…">
            {submitLabel}
          </Button>
        </div>
      </form>

      {/* 입력값(state)이 바뀔 때마다 미리보기가 즉시 다시 렌더링된다 */}
      <aside className="preview">
        <p className="preview-label">실시간 미리보기</p>
        <TodoCard todo={values} />
      </aside>
    </div>
  );
}
