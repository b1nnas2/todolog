/** 단순 박스 컨테이너. as 로 렌더링할 태그를, className 으로 추가 스타일을 바꿀 수 있다. */
export default function Card({ as: Tag = 'div', className = '', children, ...rest }) {
  return (
    <Tag className={`card ${className}`} {...rest}>
      {children}
    </Tag>
  );
}
