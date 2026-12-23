const caesarCipher = (string, factor) => {
  const stringCharacters = string.split("");

  const charCodesArray = stringCharacters.map((char) => {
    const charCode = char.charCodeAt();

    if (checkCharValidity(charCode)) {
      return applyFactor(charCode, factor);
    }

    return charCode;
  });

  return charCodesArray
    .map((charCode) => String.fromCharCode(charCode))
    .join("");
};

function checkCharValidity(charCode) {
  if (
    (charCode >= 65 && charCode <= 90) ||
    (charCode >= 97 && charCode <= 122)
  ) {
    return true;
  }
  return false;
}

function applyFactor(charCode, factor) {
  factor = factor > 26 ? factor % 26 : factor;

  const auxNewChar = charCode + factor;

  if (!checkCharValidity(auxNewChar)) {
    return charCode + factor - 26;
  }

  return charCode + factor;
}
export { caesarCipher };
