export default function Loading() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-6 bg-[#F8F9FF]">
      <div className="text-center space-y-3">
        <div className="w-8 h-8 mx-auto rounded-full border-2 border-[#181E4B]/20 border-t-[#DF6951] animate-spin" />
        <p className="font-sans text-sm text-[#5E6282]">Loading past exam papers...</p>
      </div>
    </div>
  );
}
