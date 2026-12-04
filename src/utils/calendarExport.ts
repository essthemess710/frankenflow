// ============================================================
// Calendar Export (ICS format)
// Generate standard iCalendar files for content deadlines
// ============================================================

export type CalendarEvent = {
  title: string
  description: string
  startDate: Date
  endDate: Date
  location?: string
}

export function generateICS(events: CalendarEvent[]): string {
  const lines: string[] = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//FrankenFlow//Creator Calendar//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
  ]

  for (const event of events) {
    const uid = `${Date.now()}-${Math.random().toString(36).slice(2)}@frankenflow.local`
    const dtstamp = formatICSDate(new Date())
    const dtstart = formatICSDate(event.startDate)
    const dtend = formatICSDate(event.endDate)

    lines.push('BEGIN:VEVENT')
    lines.push(`UID:${uid}`)
    lines.push(`DTSTAMP:${dtstamp}`)
    lines.push(`DTSTART:${dtstart}`)
    lines.push(`DTEND:${dtend}`)
    lines.push(`SUMMARY:${escapeICSText(event.title)}`)
    lines.push(`DESCRIPTION:${escapeICSText(event.description)}`)
    if (event.location) {
      lines.push(`LOCATION:${escapeICSText(event.location)}`)
    }
    lines.push('STATUS:CONFIRMED')
    lines.push('END:VEVENT')
  }

  lines.push('END:VCALENDAR')
  return lines.join('\r\n')
}

function formatICSDate(date: Date): string {
  // Format: YYYYMMDDTHHmmssZ (UTC)
  const year = date.getUTCFullYear()
  const month = String(date.getUTCMonth() + 1).padStart(2, '0')
  const day = String(date.getUTCDate()).padStart(2, '0')
  const hour = String(date.getUTCHours()).padStart(2, '0')
  const minute = String(date.getUTCMinutes()).padStart(2, '0')
  const second = String(date.getUTCSeconds()).padStart(2, '0')
  return `${year}${month}${day}T${hour}${minute}${second}Z`
}

function escapeICSText(text: string): string {
  return text
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\n/g, '\\n')
}
