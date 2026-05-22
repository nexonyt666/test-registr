import { getDatabase } from "@netlify/database";

export default async (req) => {
  const db = getDatabase();

  if (req.method === "GET") {
    const result = await db.sql`
      SELECT id, submitted_at, data
      FROM registrations
      ORDER BY submitted_at DESC
    `;
    const rows = result.rows.map((row) => ({
      id: row.id.toString(),
      submittedAt: row.submitted_at,
      ...row.data,
    }));
    return Response.json(rows);
  }

  if (req.method === "POST") {
    const body = await req.json();
    const { id: _id, submittedAt: _submittedAt, ...formData } = body;
    const result = await db.sql`
      INSERT INTO registrations (data)
      VALUES (${JSON.stringify(formData)}::jsonb)
      RETURNING id, submitted_at
    `;
    const row = result.rows[0];
    return Response.json(
      { id: row.id.toString(), submittedAt: row.submitted_at, ...formData },
      { status: 201 }
    );
  }

  return new Response("Method not allowed", { status: 405 });
};

export const config = {
  path: "/api/registrations",
};
