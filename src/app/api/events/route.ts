import { NextRequest, NextResponse } from 'next/server';
import { createPool } from 'mysql2/promise';
import { revalidateTag } from 'next/cache';

// Create a connection pool similar to the one in auth.ts
const pool = createPool({
  host: 'localhost',
  user: 'root',
  password: 'root',
  database: 'authentication', // You might want to use the same database or a different one
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Extract event data from request body
    const { title, description, location, date, imgLink, link } = body;
    
    // Validate required fields
    if (!title || !description || !location || !date) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }
    
    // Generate a unique ID (you could use UUID or other methods)
    const id = Date.now().toString();
    
    // Insert event into database
    const connection = await pool.getConnection();
    try {
      // Check if events table exists, if not create it
      await connection.query(`
        CREATE TABLE IF NOT EXISTS events (
          id VARCHAR(36) NOT NULL PRIMARY KEY,
          title VARCHAR(255) NOT NULL,
          description TEXT NOT NULL,
          location VARCHAR(255) NOT NULL,
          date VARCHAR(255) NOT NULL,
          imgLink TEXT,
          link TEXT,
          createdAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
        )
      `);
      
      // Insert the new event
      await connection.query(
        `INSERT INTO events (id, title, description, location, date, imgLink, link) 
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [id, title, description, location, date, imgLink || null, link || null]
      );
      
      // Revalidate the 'events' tag to refresh the data
      revalidateTag('events');
      
      return NextResponse.json({ success: true, id }, { status: 201 });
    } finally {
      connection.release();
    }
  } catch (error) {
    console.error('Error adding event:', error);
    return NextResponse.json(
      { error: 'Failed to add event' },
      { status: 500 }
    );
  }
}

// Optional: Add a GET endpoint to retrieve events
export async function GET() {
  try {
    const connection = await pool.getConnection();
    try {
      // Ensure the events table exists before selecting
      await connection.query(`
        CREATE TABLE IF NOT EXISTS events (
          id VARCHAR(36) NOT NULL PRIMARY KEY,
          title VARCHAR(255) NOT NULL,
          description TEXT NOT NULL,
          location VARCHAR(255) NOT NULL,
          date VARCHAR(255) NOT NULL,
          imgLink TEXT,
          link TEXT,
          createdAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
        )
      `);
      const [rows] = await connection.query('SELECT * FROM events ORDER BY createdAt DESC');
      return NextResponse.json(rows);
    } finally {
      connection.release();
    }
  } catch (error) {
    console.error('Error fetching events:', error);
    return NextResponse.json(
      { error: 'Failed to fetch events' },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, title, description, location, date, imgLink, link } = body;
    if (!id || !title || !description || !location || !date) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }
    const connection = await pool.getConnection();
    try {
      await connection.query(`
        CREATE TABLE IF NOT EXISTS events (
          id VARCHAR(36) NOT NULL PRIMARY KEY,
          title VARCHAR(255) NOT NULL,
          description TEXT NOT NULL,
          location VARCHAR(255) NOT NULL,
          date VARCHAR(255) NOT NULL,
          imgLink TEXT,
          link TEXT,
          createdAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
        )
      `);
      const [result] = await connection.query(
        `UPDATE events SET title=?, description=?, location=?, date=?, imgLink=?, link=? WHERE id=?`,
        [title, description, location, date, imgLink || null, link || null, id]
      );
      if (!result) {
        return NextResponse.json({ error: 'Event not found' }, { status: 404 });
      }
      return NextResponse.json({ success: true }, { status: 200 });
    } finally {
      connection.release();
    }
  } catch (error) {
    console.error('Error updating event:', error);
    return NextResponse.json(
      { error: 'Failed to update event' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    
    if (!id) {
      return NextResponse.json(
        { error: 'Event ID is required' },
        { status: 400 }
      );
    }
    
    const connection = await pool.getConnection();
    try {
      const [result] = await connection.query(
        'DELETE FROM events WHERE id = ?',
        [id]
      );
      
      // Revalidate the 'events' tag to refresh the data
      revalidateTag('events');
      
      return NextResponse.json({ success: true }, { status: 200 });
    } finally {
      connection.release();
    }
  } catch (error) {
    console.error('Error deleting event:', error);
    return NextResponse.json(
      { error: 'Failed to delete event' },
      { status: 500 }
    );
  }
}