interface AvatarProps {
  src?: string;
  alt?: string;
  name?: string;
}

export default function Avatar({
  src,
  alt = "Avatar",
  name,
}: AvatarProps) {
  if (src) {
    return (
      <img
        src={src}
        alt={alt}
      />
    );
  }

  return (
    <div aria-label={alt}>
      {name?.charAt(0).toUpperCase() ?? "?"}
    </div>
  );
}