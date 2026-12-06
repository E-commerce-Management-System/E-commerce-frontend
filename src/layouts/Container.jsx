export default function Container({ children, className = '' }) {
  return (
    <div className={`w-full px-6 lg:px-12 ${className}`}>
      {children}
    </div>
  );
}