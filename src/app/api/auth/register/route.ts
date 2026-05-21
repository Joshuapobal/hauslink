import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import bcrypt from 'bcryptjs'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { firstName, lastName, email, password, phone, whatsappNumber, role } = body

    if (!firstName || !lastName || !email || !password || !role) {
      return NextResponse.json(
        { error: 'All required fields must be filled' },
        { status: 400 }
      )
    }

    const existingUser = await prisma.user.findUnique({ where: { email } })

    if (existingUser) {
      return NextResponse.json(
        { error: 'An account with this email already exists' },
        { status: 409 }
      )
    }

    const passwordHash = await bcrypt.hash(password, 12)
    const prismaRole = (role as string).toUpperCase() as 'TENANT' | 'LANDLORD'

    const user = await prisma.user.create({
      data: {
        firstName,
        lastName,
        email,
        passwordHash,
        phone: phone || null,
        whatsappNumber: whatsappNumber || null,
        role: prismaRole,
      },
    })

    return NextResponse.json(
      { message: 'Account created successfully', userId: user.id, role: user.role },
      { status: 201 }
    )
  } catch (error: unknown) {
    const message = error instanceof Error
      ? error.message
      : String(error)
    console.error('Registration error:', message)
    return NextResponse.json(
      { error: message },
      { status: 500 }
    )
  }
}
