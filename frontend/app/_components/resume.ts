/**
 * Where the resume lives. To update it, replace the PDF in /public (keep the
 * same filename) and bump RESUME_UPDATED.
 *
 * Kept in a plain module (not ResumeButton's "use client" file) so server
 * components like the Trainer Card can import the URL as a real string.
 */
export const RESUME_URL = "/Vepaul_Hariprashad_Resume.pdf";
export const RESUME_UPDATED = "NOV 2026";
