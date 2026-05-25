import { NextRequest, NextResponse } from 'next/server';
import { authServerService } from '@/lib/services/AuthService';

export async function POST(request: NextRequest) {
  try {
    const { email } = await request.json();

    if (!email) {
      return NextResponse.json(
        { success: false, error: 'Email is required', code: 'VALIDATION_ERROR' },
        { status: 400 }
      );
    }

    const result = await authServerService.resendVerificationEmail(email);

    if (!result.success) {
      const statusCodeMap: Record<string, number> = {
        'EMAIL_NOT_FOUND': 404,
        'ALREADY_VERIFIED': 400,
        'TOO_MANY_REQUESTS': 429,
      };
      
      return NextResponse.json(
        { success: false, error: result.error, code: result.errorCode },
        { status: statusCodeMap[result.errorCode || ''] || 500 }
      );
    }

    return NextResponse.json({ success: true, message: 'Verification email sent' });
  } catch (error) {
    console.error('Resend verification error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error', code: 'INTERNAL_ERROR' },
      { status: 500 }
    );
  }
}