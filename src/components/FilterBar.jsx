import { SORT_OPTIONS, STATUS_TABS } from '../lib/constants';

/**
 * 상태 탭 + 검색어 + 정렬. 상태는 갖지 않고(부모가 소유) 값과 변경 함수만 props 로 받는다.
 * → "상태는 위에서 아래로(props), 이벤트는 아래에서 위로(콜백)" 흐름.
 * counts 를 넘기면 탭 옆에 개수가 표시된다.
 */
export default function FilterBar({
  status,
  onStatusChange,
  counts,
  search,
  onSearchChange,
  sort,
  onSortChange,
}) {
  return (
    <div className="filter-bar">
      <div className="tabs" role="tablist" aria-label="완료 여부 필터">
        {STATUS_TABS.map((tab) => (
          <button
            key={tab.value}
            type="button"
            role="tab"
            aria-selected={status === tab.value}
            className={status === tab.value ? 'tab active' : 'tab'}
            onClick={() => onStatusChange(tab.value)}
          >
            {tab.label}
            {counts && <span className="tab-count">{counts[tab.value]}</span>}
          </button>
        ))}
      </div>
      <div className="filter-controls">
        <input
          type="search"
          className="input"
          placeholder="할 일·메모 검색"
          aria-label="할 일 검색"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
        />
        <select
          className="input"
          aria-label="정렬"
          value={sort}
          onChange={(e) => onSortChange(e.target.value)}
        >
          {SORT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
