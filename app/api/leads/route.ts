import { env } from 'cloudflare:workers';
import { createLeadsTable } from '@/db/schema';

type LeadPayload = Record<string, unknown> & {
  type?: string; source?: string; package?: string; name?: string; business?: string;
  email?: string; phone?: string; url?: string; industry?: string;
};

const clean = (value: unknown, max = 250) => typeof value === 'string' ? value.trim().slice(0,max) : '';

export async function POST(request: Request) {
  try {
    const body = await request.json() as LeadPayload;
    const email = clean(body.email,254);
    const name = clean(body.name,120);
    if (!name || !/^\S+@\S+\.\S+$/.test(email)) return Response.json({ok:false,error:'Valid name and email are required.'},{status:400});
    const safePayload = JSON.stringify(body).slice(0,12000);
    const db = (env as unknown as { DB: D1Database }).DB;
    await db.prepare(createLeadsTable).run();
    await db.prepare(`INSERT INTO leads (lead_type,source,package_name,name,business,email,phone,website_url,industry,payload_json) VALUES (?,?,?,?,?,?,?,?,?,?)`)
      .bind(clean(body.type,80)||'website-request',clean(body.source,120)||'Website',clean(body.package,80)||null,name,clean(body.business,160)||null,email,clean(body.phone,60)||null,clean(body.url,500)||null,clean(body.industry,100)||null,safePayload).run();
    return Response.json({ok:true});
  } catch (error) {
    console.error('Lead submission failed', error);
    return Response.json({ok:false,error:'Unable to save the request.'},{status:500});
  }
}
