import { redirect } from 'next/navigation';

interface BooksPageProps {
  searchParams: Promise<{ book?: string }>;
}

export default async function BooksPage({ searchParams }: BooksPageProps) {
  const resolvedParams = await searchParams;
  if (resolvedParams.book) {
    const target =
      resolvedParams.book === 'rs-aggarwal-quant'
        ? 'quantitative-aptitude'
        : resolvedParams.book;
    redirect(`/lessons/${target}`);
  }

  redirect('/lessons');
}
