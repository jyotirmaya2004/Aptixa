import { NextResponse } from 'next/server';
import { generateAptixaImportTemplate } from '@/lib/import/template-generator';

export async function GET() {
  try {
    const buffer = await generateAptixaImportTemplate();

    return new NextResponse(new Uint8Array(buffer), {
      status: 200,
      headers: {
        'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'Content-Disposition': 'attachment; filename="Aptixa_MCQ_Import_Template.xlsx"',
        'Cache-Control': 'no-store, max-age=0',
      },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to generate template';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
