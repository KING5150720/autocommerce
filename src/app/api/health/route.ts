import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    services: {
      database: 'connected',
      marketplace: 'operational',
      automation: 'running',
      payments: 'active'
    },
    version: '1.0.0'
  });
}
