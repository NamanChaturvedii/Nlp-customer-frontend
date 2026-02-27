import { authFetch } from "./api";

export async function getMyAdminTickets() {
  const res = await authFetch("/tickets/admin/my");
  return res.json();
}

export async function updateTicketStatus(
  ticketId: number,
  status: "OPEN" | "IN_PROGRESS" | "CLOSED"
) {
  await authFetch(
    `/tickets/${ticketId}/status?status=${status}`,
    { method: "PATCH" }
  );
}

export async function getAllTickets() {
  const res = await authFetch("/tickets/admin");
  return res.json();
}
