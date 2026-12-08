import { test } from 'node:test';
import assert from 'node:assert/strict';
import { berekenVergoeding, vergoedeKilometers, parseBedrag, VergoedingFout } from '../src/vergoeding/bereken.js';

test('maaltijd onder het maximum wordt volledig vergoed', () => {
  const { uitTeKeren } = berekenVergoeding({ categorie: 'maaltijd', bedrag: 18.5 });
  assert.equal(uitTeKeren, 18.5);
});

test('nul kilometer geeft geen vergoeding', () => {
  assert.equal(vergoedeKilometers(0), 0);
});

test('maximaal 150 kilometer per declaratie', () => {
  assert.equal(vergoedeKilometers(200), 150);
});

test('kilometervergoeding telt alle gereden kilometers mee tot maximaal 150', () => {
  const vergoeding = berekenVergoeding({ categorie: 'kilometers', kilometers: 10 });
  assert.equal(vergoeding.opbouw.vergoedeKilometers, 10);
  assert.equal(vergoeding.uitTeKeren, 2.3);
});

test('bedrag met een komma wordt goed gelezen', () => {
  assert.equal(parseBedrag('12,50'), 12.5);
});

test('euroteken en spaties worden genegeerd', () => {
  assert.equal(parseBedrag(' € 7,95'), 7.95);
});

test('maaltijd boven het maximum wordt afgetopt, ov niet', () => {
  const maaltijd = berekenVergoeding({ categorie: 'maaltijd', bedrag: 45 });
  assert.equal(maaltijd.uitTeKeren, 30);
  assert.equal(maaltijd.opbouw.afgetopt, true);
  assert.equal(berekenVergoeding({ categorie: 'ov', bedrag: 45 }).uitTeKeren, 45);
});

test('goedkeuring is teamleider tot en met €250,00 en manager daarboven', () => {
  const teamleider = berekenVergoeding({ categorie: 'ov', bedrag: 250 });
  assert.equal(teamleider.uitTeKeren, 250);
  assert.equal(teamleider.opbouw.goedkeuring, 'teamleider');

  const manager = berekenVergoeding({ categorie: 'ov', bedrag: 250.01 });
  assert.equal(manager.uitTeKeren, 250.01);
  assert.equal(manager.opbouw.goedkeuring, 'manager');
});

test('goedkeuring is gebaseerd op het bedrag na aftopping', () => {
  const hotel = berekenVergoeding({ categorie: 'hotel', bedrag: 300 });
  assert.equal(hotel.uitTeKeren, 250);
  assert.equal(hotel.opbouw.afgetopt, true);
  assert.equal(hotel.opbouw.goedkeuring, 'teamleider');
});

test('goedkeuring volgt het afgeronde uit te keren bedrag', () => {
  assert.equal(
    berekenVergoeding({ categorie: 'ov', bedrag: 250.004 }).opbouw.goedkeuring,
    'teamleider',
  );
  assert.equal(
    berekenVergoeding({ categorie: 'ov', bedrag: 250.006 }).opbouw.goedkeuring,
    'manager',
  );
});

test('kilometervergoeding bevat het goedkeuringsniveau', () => {
  const kilometers = berekenVergoeding({ categorie: 'kilometers', kilometers: 200 });
  assert.equal(kilometers.uitTeKeren, 34.5);
  assert.equal(kilometers.opbouw.vergoedeKilometers, 150);
  assert.equal(kilometers.opbouw.goedkeuring, 'teamleider');
});

test('onbekende categorie wordt geweigerd', () => {
  assert.throws(() => berekenVergoeding({ categorie: 'cadeau', bedrag: 20 }), VergoedingFout);
});

test('bedrag van nul wordt geweigerd', () => {
  assert.throws(() => berekenVergoeding({ categorie: 'hotel', bedrag: '0,00' }), VergoedingFout);
});
