import { NextResponse } from 'next/server';

// 1. Datos simulados (Mock Data) basados en tu diseño AWOS
const categoriesDB = [
{
    id: "cat-uuid-001",
    name: "Electrónicos",
    slug: "electronicos",
    description: "Gadgets y accesorios tecnológicos",
    imageUrl: "https://cdn.mitienda.com/cat/electronicos.jpg",
    isActive: true,
    createdAt: "2026-01-15T10:00:00Z",
    updatedAt: "2026-03-20T08:00:00Z"
},
{
    id: "cat-uuid-002",
    name: "Ropa Deportiva",
    slug: "ropa-deportiva",
    description: "Indumentaria para actividades físicas",
    isActive: true,
    createdAt: "2026-05-27T12:00:00Z",
    updatedAt: "2026-05-27T12:00:00Z"
 }
];

// 2. Método GET para listar las categorías
export async function GET(request: Request) {
  // Simulamos la metadata de paginación que pide tu contrato
  const meta = {
    page: 1,
    limit: 10,
    total: categoriesDB.length,
    totalPages: 1
  };

  // Retornamos el JSON con el status 200 OK
  return NextResponse.json({ data: categoriesDB, meta: meta }, { status: 200 });
}

// Agrega esto debajo de tu función GET existente

export async function POST(request: Request) {
  try {
    // Obtenemos los datos que envía el cliente (Postman o el Frontend)
    const body = await request.json();

    // Caso de Error 422: Si no nos envían el nombre, rechazamos la petición
    if (!body.name) {
      return NextResponse.json(
        {
          code: "VALIDATION_ERROR",
          message: "Los datos enviados no son válidos.",
          details: { name: "El nombre es obligatorio." }
        },
        { status: 422 }
      );
    }

    // Caso OK 201: Simulamos la creación de la categoría
    const newCategory = {
      id: `cat-uuid-${Math.floor(Math.random() * 1000)}`, // Generamos un ID falso
      name: body.name,
      slug: body.name.toLowerCase().replace(/ /g, '-'),
      description: body.description || "",
      imageUrl: body.imageUrl || null,
      isActive: body.isActive !== undefined ? body.isActive : true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    // Retornamos la nueva categoría con el status 201 Created
    return NextResponse.json(newCategory, { status: 201 });

  } catch (error) {
    // Si envían un JSON malformado
    return NextResponse.json(
      { code: "BAD_REQUEST", message: "Cuerpo de la petición inválido." },
      { status: 400 }
    );
  }
}