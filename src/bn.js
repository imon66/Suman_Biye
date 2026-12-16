const BN_DIGITS = '০১২৩৪৫৬৭৮৯'

// ইংরেজি সংখ্যাকে বাংলা সংখ্যায় বদলায়, যেমন 7 -> "০৭"
export function toBn(value, pad = 0) {
  return String(value)
    .padStart(pad, '0')
    .replace(/\d/g, (d) => BN_DIGITS[d])
}
