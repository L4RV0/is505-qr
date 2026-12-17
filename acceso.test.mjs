// Prueba propia del examen: un mismo código QR no puede ingresar dos veces.
import {test} from 'node:test'
import assert from 'node:assert/strict'
import {registrarIngreso} from './acceso.js'

const tickets = [
  {id: 't1', eventId: 'e1', name: 'Ana Ficticia', code: 'PASE-001', checkedIn: false},
  {id: 't2', eventId: 'e1', name: 'Luis Ficticio', code: 'PASE-002', checkedIn: false}
]

test('El primer ingreso con un código válido se registra', () => {
  const r = registrarIngreso(tickets, 'pase-001', 'e1')
  assert.equal(r.ok, true)
  assert.equal(r.ticket.checkedIn, true)
  assert.equal(r.tickets.find(t => t.id === 't1').checkedIn, true)
  assert.equal(r.tickets.find(t => t.id === 't2').checkedIn, false)
  assert.equal(tickets[0].checkedIn, false, 'no modifica la lista original')
})

test('El mismo código QR no permite un segundo ingreso', () => {
  const primero = registrarIngreso(tickets, 'PASE-001', 'e1')
  const segundo = registrarIngreso(primero.tickets, 'PASE-001', 'e1')
  assert.equal(segundo.ok, false)
  assert.match(segundo.error, /ya se utilizó/)
})

test('Un código de otro evento o inexistente se rechaza', () => {
  assert.equal(registrarIngreso(tickets, 'PASE-001', 'e2').ok, false)
  assert.equal(registrarIngreso(tickets, 'NO-EXISTE', 'e1').ok, false)
})
