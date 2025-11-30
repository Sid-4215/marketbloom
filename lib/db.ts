import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { 
    rejectUnauthorized: false 
  },
  max: 5,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 15000,
  query_timeout: 10000,
});

// Connection events
pool.on('connect', () => {
  console.log('✅ Database connected successfully');
});

pool.on('error', (err) => {
  console.error('❌ Database connection error:', err.message);
});

pool.on('remove', () => {
  console.log('ℹ️ Database connection removed');
});

export async function initDB() {
  try {
    const client = await pool.connect();
    try {
      // Simple test query
      await client.query('SELECT 1 as test');
      console.log('✅ Database connection test passed');
      
      // Create table if not exists
      await client.query(`
        CREATE TABLE IF NOT EXISTS submissions (
          id SERIAL PRIMARY KEY,
          name TEXT NOT NULL,
          business TEXT NOT NULL,
          service TEXT NOT NULL,
          phone TEXT NOT NULL,
          message TEXT,
          timestamp TIMESTAMPTZ DEFAULT NOW(),
          status TEXT DEFAULT 'new'
        );
      `);
      console.log("✅ Database table ready");
    } finally {
      client.release();
    }
  } catch (err) {
    console.error("❌ Database initialization failed:", err);
    console.log("💡 Check your DATABASE_URL and network connection");
  }
}

// Initialize on import
setTimeout(() => {
  initDB().catch(console.error);
}, 1000);

export default pool;