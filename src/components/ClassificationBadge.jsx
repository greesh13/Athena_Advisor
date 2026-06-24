const STYLES = {
  PUBLIC:       'bg-green-100 text-green-800 border border-green-300',
  INTERNAL:     'bg-blue-100 text-blue-800 border border-blue-300',
  CONFIDENTIAL: 'bg-yellow-100 text-yellow-800 border border-yellow-300',
  RESTRICTED:   'bg-red-100 text-red-800 border border-red-300',
};

export default function ClassificationBadge({ level, small = false }) {
  const cls = STYLES[level] ?? STYLES.INTERNAL;
  return (
    <span className={`inline-block font-mono font-bold tracking-widest rounded-none ${small ? 'text-[9px] px-1.5 py-0.5' : 'text-[10px] px-2 py-1'} ${cls}`}>
      {level}
    </span>
  );
}
