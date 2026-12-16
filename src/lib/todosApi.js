import { getClient } from './supabase';

/**
 * Supabase 원격 데이터 접근은 전부 이 파일에서만 한다.
 * 컴포넌트는 "어떻게 가져오는지"를 몰라도 되고, 훅을 통해 결과만 받는다.
 * (RLS 설정으로 로그인한 사용자 본인의 할 일만 조회·수정·삭제된다)
 */
const TABLE = 'todos';

function pick(values) {
  return {
    title: values.title.trim(),
    memo: values.memo.trim(),
    priority: values.priority,
    due_date: values.due_date || null,
    done: Boolean(values.done),
  };
}

export async function fetchTodos() {
  const { data, error } = await getClient()
    .from(TABLE)
    .select('*')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data;
}

export async function fetchTodo(id) {
  const { data, error } = await getClient().from(TABLE).select('*').eq('id', id).maybeSingle();
  if (error) throw error;
  return data; // 없으면 null → 화면에서 "빈 상태"로 처리
}

export async function createTodo(values) {
  const { data, error } = await getClient().from(TABLE).insert(pick(values)).select().single();
  if (error) throw error;
  return data;
}

export async function updateTodo(id, values) {
  const { data, error } = await getClient()
    .from(TABLE)
    .update({ ...pick(values), updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single();
  if (error) throw error;
  return data;
}

/** 완료 체크만 바꾸는 가벼운 수정 */
export async function setTodoDone(id, done) {
  const { error } = await getClient()
    .from(TABLE)
    .update({ done, updated_at: new Date().toISOString() })
    .eq('id', id);
  if (error) throw error;
}

export async function deleteTodo(id) {
  const { data, error } = await getClient().from(TABLE).delete().eq('id', id).select();
  if (error) throw error;
  if (!data || data.length === 0) {
    throw new Error('삭제할 권한이 없거나 이미 삭제된 할 일입니다.');
  }
}
