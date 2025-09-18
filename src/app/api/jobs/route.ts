import { NextRequest, NextResponse } from 'next/server';
import { createPool } from 'mysql2/promise';
import { revalidateTag } from 'next/cache';

// Create a connection pool
const pool = createPool({
  host: 'localhost',
  user: 'root',
  password: 'root',
  database: 'authentication',
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Extract job data from request body
    const { title, department, description, location, link } = body;
    
    // Validate required fields
    if (!title || !department || !description || !location) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }
    
    // Generate a unique ID
    const id = Date.now().toString();
    
    // Insert job into database
    const connection = await pool.getConnection();
    try {
      // Check if jobs table exists, if not create it
      await connection.query(`
        CREATE TABLE IF NOT EXISTS jobs (
          id VARCHAR(36) NOT NULL PRIMARY KEY,
          title VARCHAR(255) NOT NULL,
          department VARCHAR(255) NOT NULL,
          description TEXT NOT NULL,
          location VARCHAR(50) NOT NULL,
          link TEXT,
          createdAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
        )
      `);
      
      // Insert the new job
      await connection.query(
        `INSERT INTO jobs (id, title, department, description, location, link) 
         VALUES (?, ?, ?, ?, ?, ?)`,
        [id, title, department, description, location, link || null]
      );
      
      // Revalidate the 'jobs' tag to refresh the data
      revalidateTag('jobs');
      
      return NextResponse.json({ success: true, id }, { status: 201 });
    } finally {
      connection.release();
    }
  } catch (error) {
    console.error('Error adding job:', error);
    return NextResponse.json(
      { error: 'Failed to add job' },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const connection = await pool.getConnection();
    try {
      // Ensure the jobs table exists before selecting
      await connection.query(`
        CREATE TABLE IF NOT EXISTS jobs (
          id VARCHAR(36) NOT NULL PRIMARY KEY,
          title VARCHAR(255) NOT NULL,
          department VARCHAR(255) NOT NULL,
          description TEXT NOT NULL,
          location VARCHAR(50) NOT NULL,
          link TEXT,
          createdAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
        )
      `);
      const [rows] = await connection.query('SELECT * FROM jobs ORDER BY createdAt DESC');
      return NextResponse.json(rows);
    } finally {
      connection.release();
    }
  } catch (error) {
    console.error('Error fetching jobs:', error);
    return NextResponse.json(
      { error: 'Failed to fetch jobs' },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, title, department, description, location, link } = body;
    if (!id || !title || !department || !description || !location) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }
    const connection = await pool.getConnection();
    try {
      await connection.query(`
        CREATE TABLE IF NOT EXISTS jobs (
          id VARCHAR(36) NOT NULL PRIMARY KEY,
          title VARCHAR(255) NOT NULL,
          department VARCHAR(255) NOT NULL,
          description TEXT NOT NULL,
          location VARCHAR(50) NOT NULL,
          link TEXT,
          createdAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
        )
      `);
      const [result] = await connection.query(
        `UPDATE jobs SET title=?, department=?, description=?, location=?, link=? WHERE id=?`,
        [title, department, description, location, link || null, id]
      );
      
      // Revalidate the 'jobs' tag to refresh the data
      revalidateTag('jobs');
      
      return NextResponse.json({ success: true }, { status: 200 });
    } finally {
      connection.release();
    }
  } catch (error) {
    console.error('Error updating job:', error);
    return NextResponse.json(
      { error: 'Failed to update job' },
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
        { error: 'Job ID is required' },
        { status: 400 }
      );
    }
    
    const connection = await pool.getConnection();
    try {
      const [result] = await connection.query(
        'DELETE FROM jobs WHERE id = ?',
        [id]
      );
      
      // Revalidate the 'jobs' tag to refresh the data
      revalidateTag('jobs');
      
      return NextResponse.json({ success: true }, { status: 200 });
    } finally {
      connection.release();
    }
  } catch (error) {
    console.error('Error deleting job:', error);
    return NextResponse.json(
      { error: 'Failed to delete job' },
      { status: 500 }
    );
  }
}