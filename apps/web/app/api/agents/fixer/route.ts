import { NextRequest, NextResponse } from 'next/server';
import { fixCodeWithAI } from '@/convex/functions/agents';

export async function POST(req: NextRequest) {
  const { code } = await req.json();
  const fixedCode = await fixCodeWithAI(code);
  return NextResponse.json({ fixedCode });
}