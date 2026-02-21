'use client';

interface VideoProps {
  src: string;
  alt?: string;
  autoPlay?: boolean;
  loop?: boolean;
  muted?: boolean;
  controls?: boolean;
}

export default function Video({
  src,
  alt = 'Video',
  autoPlay = false,
  loop = false,
  muted = false,
  controls = true,
}: VideoProps) {
  return (
    <video
      src={src}
      alt={alt}
      autoPlay={autoPlay}
      loop={loop}
      muted={muted}
      controls={controls}
      className="w-full max-w-2xl rounded-lg my-6"
      style={{ maxWidth: '100%' }}
    />
  );
}
