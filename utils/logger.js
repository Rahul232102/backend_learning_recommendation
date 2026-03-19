/* ---------- SIMPLE LOGGER UTILITY ---------- */

export const log = (message) => {

  const timestamp = new Date().toISOString();

  if (typeof message === "object") {
    console.log(`[LOG] ${timestamp}`, JSON.stringify(message, null, 2));
  } else {
    console.log(`[LOG] ${timestamp} - ${message}`);
  }

};