/** Base URL of the local backend. Set NEXT_PUBLIC_API_BASE_URL in .env.local to override. */
export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000";

export async function checkHealth(): Promise<boolean> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/health`, { cache: "no-store" });
    return response.ok;
  } catch {
    return false;
  }
}

// TODO (candidate): add a function that sends the selected workbook to
// POST /api/wip-import/preview as multipart/form-data (field name `file`)
// and returns the parsed preview or the backend's error message.
