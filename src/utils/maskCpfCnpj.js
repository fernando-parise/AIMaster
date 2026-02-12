/**
 * Remove all non-numeric characters from a string
 * @param {string} value
 * @returns {string}
 */
export const onlyNumbers = (value) => {
  return (value || '').replace(/\D/g, '');
};

/**
 * Apply CPF mask: 000.000.000-00
 * @param {string} value - raw or partially formatted CPF
 * @returns {string}
 */
export const maskCpf = (value) => {
  const digits = onlyNumbers(value).slice(0, 11);
  return digits
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d{1,2})$/, '$1-$2');
};

/**
 * Apply CNPJ mask: 00.000.000/0000-00
 * @param {string} value - raw or partially formatted CNPJ
 * @returns {string}
 */
export const maskCnpj = (value) => {
  const digits = onlyNumbers(value).slice(0, 14);
  return digits
    .replace(/(\d{2})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d)/, '$1/$2')
    .replace(/(\d{4})(\d{1,2})$/, '$1-$2');
};

/**
 * Automatically detect whether the value is a CPF or CNPJ and apply the
 * appropriate mask. Values with up to 11 digits are treated as CPF;
 * values with 12-14 digits are treated as CNPJ.
 *
 * @param {string} value - raw or partially formatted CPF/CNPJ
 * @returns {string}
 */
export const maskCpfCnpj = (value) => {
  const digits = onlyNumbers(value);
  if (digits.length <= 11) {
    return maskCpf(digits);
  }
  return maskCnpj(digits);
};
