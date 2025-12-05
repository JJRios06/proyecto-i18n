import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcrypt";

export async function POST(req: Request) {
    try {
        const { email, password, language } = await req.json();

        if (!email || !password) {
            return NextResponse.json(
                { error: "Email y contraseña requeridos." },
                { status: 400 }
            );
        }

        // Encriptar la contraseña
        const hashed = await bcrypt.hash(password, 10);

        // Crear usuario
        const user = await prisma.user.create({
            data: {
                email,
                password: hashed,
                language: language ?? "es",
            },
        });

        return NextResponse.json(
            {
                message: "Usuario creado",
                user: {
                    id: user.id,
                    email: user.email,
                },
            },
            { status: 201 }
        );
    } catch (error) {
        console.error(error);
        return NextResponse.json(
            { error: "Error registrando usuario" },
            { status: 500 }
        );
    }
}
