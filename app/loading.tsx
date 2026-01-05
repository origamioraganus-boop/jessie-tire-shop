export default function Loading() {
  return (
    <div className="min-h-screen bg-black text-zinc-100 flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="relative w-14 h-14">
          <div className="absolute inset-0 rounded-full border-2 border-zinc-800" />
          <div className="absolute inset-0 rounded-full border-2 border-blue-500 border-t-transparent animate-spin" />
        </div>
        <div className="text-sm text-zinc-400">Loading Jessie's Tires…</div>
      </div>
    </div>
  );
}




