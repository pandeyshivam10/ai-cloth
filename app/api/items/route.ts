import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Item from '@/models/Item';

interface CreateItemBody {
    name: string;
    description: string;
}

// GET: Fetch all items
export async function GET() {
    try {
        await connectDB();
        const items = await Item.find({}).sort({ createdAt: -1 });
        
        return NextResponse.json(
            { items, message: 'Items retrieved successfully' },
            { status: 200 }
        );
    } catch (error) {
        console.error('Database Error:', error);
        return NextResponse.json(
            { error: 'Failed to fetch items' },
            { status: 500 }
        );
    }
}

// POST: Create a new item
export async function POST(request: Request) {
    try {
        await connectDB();
        const body = await request.json() as CreateItemBody;
        
        const newItem = await Item.create(body);
        
        return NextResponse.json(
            { item: newItem, message: 'Item created successfully' },
            { status: 201 }
        );
    } catch (error) {
        console.error('Database Error:', error);
        return NextResponse.json(
            { error: 'Failed to create item' },
            { status: 500 }
        );
    }
}

// DELETE: Remove an item
export async function DELETE(request: Request) {
    try {
        await connectDB();
        const { searchParams } = new URL(request.url);
        const id = searchParams.get('id');

        if (!id) {
            return NextResponse.json(
                { error: 'Item ID is required' },
                { status: 400 }
            );
        }

        const deletedItem = await Item.findByIdAndDelete(id);
        
        if (!deletedItem) {
            return NextResponse.json(
                { error: 'Item not found' },
                { status: 404 }
            );
        }
        
        return NextResponse.json(
            { message: 'Item deleted successfully' },
            { status: 200 }
        );
    } catch (error) {
        console.error('Database Error:', error);
        return NextResponse.json(
            { error: 'Failed to delete item' },
            { status: 500 }
        );
    }
}