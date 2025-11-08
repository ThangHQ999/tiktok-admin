import { NextResponse } from 'next/server';

export async function POST() {
  return NextResponse.json(
    { message: 'Logged out' },
    {
      status: 200,
      headers: {
        'Set-Cookie':
          'admin-token=; path=/; max-age=0; HttpOnly; Secure; SameSite=Lax',
      },
    }
  );
}
