import Link from 'next/link';
import Image from 'next/image';

type PostCoverImageProps = {
  imageProps: React.ComponentProps<typeof Image>;
  linkProps: React.ComponentProps<typeof Link>;
};

export function PostCoverImage({ linkProps, imageProps }: PostCoverImageProps) {
  return (
    <Link
      {...linkProps}
      className={`w-full h-full overflow-hidden rounded-xl ${linkProps.className ?? ''}`}
    >
      <Image
        {...imageProps}
        className={`w-full h-full object-cover object-center group-hover:scale-105 transition ${imageProps.className ?? ''}`}
        alt={imageProps.alt}
      />
    </Link>
  );
}
