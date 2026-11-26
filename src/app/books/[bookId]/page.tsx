import { redirect } from 'next/navigation';

interface BookDetailPageProps {
  params: Promise<{ bookId: string }>;
}

export default async function BookDetailPage({ params }: BookDetailPageProps) {
  const { bookId } = await params;
  const targetId =
    bookId === 'rs-aggarwal-quant' ? 'quantitative-aptitude' : bookId;
  redirect(`/lessons/${targetId}`);
}
