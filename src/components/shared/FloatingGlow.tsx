export default function FloatingGlow() {
  return (
    <>
      <div className="fixed top-20 left-20 w-72 h-72 bg-blue-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="fixed bottom-20 right-20 w-72 h-72 bg-purple-500/10 rounded-full blur-[120px] pointer-events-none" />
    </>
  );
}