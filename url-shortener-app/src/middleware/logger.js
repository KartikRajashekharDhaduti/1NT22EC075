export const logEvent = (action, payload) => {
  const timestamp = new Date().toISOString();
  const log = { timestamp, action, payload };
  localStorage.setItem(`log-${timestamp}`, JSON.stringify(log));
};