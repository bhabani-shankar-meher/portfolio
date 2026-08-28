import { ImageResponse } from 'next/og';
import { personal } from '@/data/portfolio';
import { buildOgElement, size, contentType } from './_og';

export const alt = `${personal.name} — ${personal.title}`;
export { size, contentType };

export default async function Image() {
  return new ImageResponse(buildOgElement(), { ...size });
}
