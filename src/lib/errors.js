/**
 * Supabase / 네트워크 오류를 사용자에게 보여줄 한국어 문장으로 바꾼다.
 * 모든 화면이 이 함수를 거치므로 에러 문구가 일관된다.
 */
export function toErrorMessage(error) {
  if (!error) return '알 수 없는 오류가 발생했습니다.';
  const message = error.message ?? String(error);

  if (message.includes('Failed to fetch') || message.includes('NetworkError')) {
    return '네트워크 연결을 확인해주세요. 요청에 실패했습니다.';
  }
  if (error.code === '42501' || message.includes('row-level security')) {
    return '권한이 없습니다. 다시 로그인해주세요.';
  }
  if (error.code === 'PGRST116') {
    return '대상을 찾을 수 없거나 권한이 없습니다.';
  }
  if (error.code === '42P01' || message.includes('Could not find the table')) {
    return 'todos 테이블이 없습니다. supabase/schema.sql 을 실행했는지 확인해주세요.';
  }
  if (message.includes('Invalid login credentials')) {
    return '이메일 또는 비밀번호가 올바르지 않습니다.';
  }
  if (message.includes('User already registered')) {
    return '이미 가입된 이메일입니다.';
  }
  return message;
}
