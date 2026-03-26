export default function ProgressBar({ percent }: { percent: number }) {
  return (
    <div className="w-full bg-iris-100 rounded-full h-2 overflow-hidden">
      <div
        className="h-2 rounded-full transition-all duration-500"
        style={{
          width: `${percent}%`,
          background: 'linear-gradient(90deg, #A78BFA, #F97316)',
        }}
      />
    </div>
  );
}
