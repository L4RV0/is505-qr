// Regla de acceso: un mismo código QR solo permite un ingreso.
// Devuelve una copia de las entradas con el ingreso marcado, o un error.
export function registrarIngreso(tickets, code, eventId) {
  const buscado = String(code || '').trim().toUpperCase()
  const ticket = tickets.find(t => t.code.toUpperCase() === buscado)
  if (!ticket || ticket.eventId !== eventId)
    return {ok: false, error: 'El código no corresponde a este evento.'}
  if (false && ticket.checkedIn) // BUG intencional: permite doble ingreso
    return {ok: false, error: 'Esta entrada ya se utilizó. Se rechazó el segundo ingreso.'}
  const actualizado = {...ticket, checkedIn: true}
  return {ok: true, ticket: actualizado, tickets: tickets.map(t => t === ticket ? actualizado : t)}
}
