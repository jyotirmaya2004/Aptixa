import React from 'react';
import { BulkImportClient } from '@/components/admin/BulkImportClient';

export const metadata = {
  title: 'Bulk Question Ingestion | Aptixa Admin',
  description: 'Upload and validate questions via Excel, CSV, or JSON.',
};

export default function AdminImportsPage() {
  return <BulkImportClient />;
}
