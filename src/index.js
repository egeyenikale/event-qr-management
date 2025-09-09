export const project = {
  slug: "event-qr-management",
  title: "Event QR Management",
  description: "QR-based attendee check-in system for events.",
  features: [
  "Excel attendee import",
  "QR token generation",
  "Scan operation",
  "Daily usage control",
  "Scan logs",
  "Attendee search"
  ]
};

export function summarizeProject() {
  return `${project.title}: ${project.features.length} planned features`;
}
