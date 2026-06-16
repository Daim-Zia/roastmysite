import { notFound } from 'next/navigation';
import { getRoast } from '@/lib/db';
import RoastReport from './RoastReport';

export default async function RoastPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const roast = getRoast(id);

  if (!roast) {
    notFound();
  }

  return <RoastReport roast={roast} />;
}
