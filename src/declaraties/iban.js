/**
 * Controleert of een IBAN geldig is op basis van formaat en MOD-97.
 *
 * @param {unknown} iban
 * @returns {boolean}
 */
export function isGeldigeIban(iban) {
  if (typeof iban !== 'string') {
    return false;
  }

  const genormaliseerd = iban.replace(/\s/g, '').toUpperCase();
  if (!/^[A-Z]{2}\d{2}[A-Z0-9]{11,30}$/.test(genormaliseerd)) {
    return false;
  }

  const herschikt = `${genormaliseerd.slice(4)}${genormaliseerd.slice(0, 4)}`;
  let numeriek = '';

  for (const teken of herschikt) {
    if (/[A-Z]/.test(teken)) {
      numeriek += (teken.charCodeAt(0) - 55).toString();
    } else {
      numeriek += teken;
    }
  }

  let rest = 0n;
  for (const cijfer of numeriek) {
    rest = (rest * 10n + BigInt(cijfer)) % 97n;
  }

  return rest === 1n;
}
