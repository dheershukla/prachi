import { cookies } from 'next/headers';
export async function isLocalAdmin(){const jar=await cookies();return Boolean(process.env.ADMIN_SESSION_TOKEN&&jar.get('admin_session')?.value===process.env.ADMIN_SESSION_TOKEN)}
