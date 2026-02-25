export default function Container({ children }: any) {
  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-12">
      {children}
    </div>
  );
}
