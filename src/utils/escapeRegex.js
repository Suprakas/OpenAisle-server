// User text goes into a MongoDB $regex, so special characters must be escaped.
// Without this, searching "(" throws, and long patterns could slow the server.
export const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
