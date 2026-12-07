import NextImage, { type ImageProps } from 'next/image';
import { sitePath } from '@/lib/site-path';

export default function SiteImage({ src, ...props }: ImageProps) {
  const imageSource = typeof src === 'string' && src.startsWith('/') && !src.startsWith('//') ? sitePath(src) : src;
  return <NextImage {...props} src={imageSource} />;
}
