import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import { env } from '$env/dynamic/private';
import * as schema from './schema';

const pool = new Pool({
	connectionString: env.DATABASE_URL ?? 'postgresql://stackpass:stackpass@localhost:5432/stackpass'
});

pool.on('error', (err) => {
	console.error('Unexpected PostgreSQL pool error:', err.message);
});

/**
 * Shared Drizzle ORM instance backed by a PostgreSQL connection pool.
 */
export const db = drizzle(pool, { schema });
