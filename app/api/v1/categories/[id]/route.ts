import { NextResponse } from 'next/server';
import { categoriesDB } from '../data';

function getCategoryById(id: string) {
  return categoriesDB.find((category) => category.id === id);
}

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const category = getCategoryById(id);

  if (!category) {
    return NextResponse.json(
      {
        code: 'NOT_FOUND',
        message: 'Categoría no encontrada.'
      },
      { status: 404 }
    );
  }

  return NextResponse.json(category, { status: 200 });
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const category = getCategoryById(id);

    if (!category) {
      return NextResponse.json(
        {
          code: 'NOT_FOUND',
          message: 'Categoría no encontrada.'
        },
        { status: 404 }
      );
    }

    const updatedCategory = {
      ...category,
      ...body,
      slug:
        body.name !== undefined
          ? body.name.toLowerCase().replace(/ /g, '-')
          : category.slug,
      updatedAt: new Date().toISOString()
    };

    const index = categoriesDB.findIndex((item) => item.id === id);
    if (index !== -1) {
      categoriesDB[index] = updatedCategory;
    }

    return NextResponse.json(updatedCategory, { status: 200 });
  } catch {
    return NextResponse.json(
      {
        code: 'BAD_REQUEST',
        message: 'Cuerpo de la petición inválido.'
      },
      { status: 400 }
    );
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const index = categoriesDB.findIndex((category) => category.id === id);

  if (index === -1) {
    return NextResponse.json(
      {
        code: 'NOT_FOUND',
        message: 'Categoría no encontrada.'
      },
      { status: 404 }
    );
  }

  categoriesDB.splice(index, 1);

  return NextResponse.json(
    {
      code: 'SUCCESS',
      message: 'Categoría eliminada correctamente.'
    },
    { status: 200 }
  );
}
