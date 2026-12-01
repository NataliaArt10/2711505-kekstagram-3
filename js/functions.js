const checkLength = (stringToValidate, maxLength) => stringToValidate.length <= maxLength;

checkLength('проверяемая строка', 20);
checkLength('проверяемая строка для дз', 20);
checkLength('проверяемая строка', 18);
checkLength('проверяемая строка', 10);


function checkToPalindrome(stringToValidate) {
  const updatedString = stringToValidate.replaceAll (' ', '').toLowerCase();
  const reversedString = updatedString.split('').reverse().join('');
  return updatedString === reversedString;
}

checkToPalindrome('топот');
checkToPalindrome('ДовОд');
checkToPalindrome('Кекс');
checkToPalindrome('Лёша на полке клопа нашёл ');


const getNumbersFromString = (stringForValidate) => {
  if (Number.isFinite(stringForValidate)) {
    const normalizeNumber = stringForValidate.toString().replace('.', '');
    return Math.abs(parseInt(normalizeNumber, 10));
  }
  const result = stringForValidate.split('').filter((char) => !Number.isNaN(parseInt(char, 10))).join('');
  return result.length > 0 ? Math.abs(parseInt(result, 10)) : NaN;
};

getNumbersFromString('2023 год'); // 2023
getNumbersFromString('ECMAScript 2022'); // 2022
getNumbersFromString('1 кефир, 0.5 батона'); // 105
getNumbersFromString('агент 007'); // 7
getNumbersFromString('а я томат'); // NaN

getNumbersFromString(2023); // 2023
getNumbersFromString(-1); // 1
getNumbersFromString(1.5);// 15
