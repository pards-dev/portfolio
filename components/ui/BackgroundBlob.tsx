type BackgroundBlobProps = {
  className?: string;
};

export default function BackgroundBlob({
  className = "",
}: BackgroundBlobProps) {
  return (
    <div
      className={`
        absolute
        rounded-full
        bg-green-300/20
        blur-3xl
        pointer-events-none
        ${className}
      `}
    />
  );
}