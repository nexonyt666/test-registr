import { getDatabase } from "@netlify/database";

export default async (req, context) => {
  const { id } = context.params;
  const db = getDatabase();

  if (req.method === "DELETE") {
    await db.sql`DELETE FROM registrations WHERE id = ${parseInt(id, 10)}`;
    return new Response(null, { status: 204 });
  }

  if (req.method === "GET") {
    const result = await db.sql`
      SELECT id, submitted_at, data
      FROM registrations
      WHERE id = ${parseInt(id, 10)}
    `;
    if (!result.rows.length) {
      return new Response("Not found", { status: 404 });
    }
    const row = result.rows[0];
    return Response.json({
      id: row.id.toString(),
      submittedAt: row.submitted_at,
      ...row.data,
    });
  }

  return new Response("Method not allowed", { status: 405 });
};

export const config = {
  path: "/api/registrations/:id",
};
