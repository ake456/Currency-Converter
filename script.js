const convertedAmountElement = document.querySelector(".convertedAmount");
const fromCurrencyElement = document.querySelector(".fromCurrency");
const toCurrencyElement = document.querySelector(".toCurrency");
const fromAmountElement = document.querySelector(".amount");
const resultElement = document.querySelector(".result");

const countries = [
  { code: "USD", name: "United States Dollar" },
  { code: "EUR", name: "Euro" },
  { code: "GBP", name: "British Pound Sterling" },
  { code: "JPY", name: "Japanese Yen" },
  { code: "CNY", name: "Chinese Yuan" },
  { code: "AED", name: "United Arab Emirates Dirham" },
  { code: "SAR", name: "Saudi Arabian Riyal" },
  { code: "QAR", name: "Qatari Riyal" },
  { code: "KWD", name: "Kuwaiti Dinar" },
  { code: "BHD", name: "Bahraini Dinar" },
  { code: "OMR", name: "Omani Rial" },
  { code: "JOD", name: "Jordanian Dinar" },
  { code: "IQD", name: "Iraqi Dinar" },
  { code: "SYP", name: "Syrian Pound" },
  { code: "LBP", name: "Lebanese Pound" },
  { code: "EGP", name: "Egyptian Pound" },
  { code: "LYD", name: "Libyan Dinar" },
  { code: "TND", name: "Tunisian Dinar" },
  { code: "DZD", name: "Algerian Dinar" },
  { code: "MAD", name: "Moroccan Dirham" },
  { code: "MRU", name: "Mauritanian Ouguiya" },
  { code: "SDG", name: "Sudanese Pound" },
  { code: "SOS", name: "Somali Shilling" },
  { code: "DJF", name: "Djiboutian Franc" },
  { code: "KMF", name: "Comorian Franc" },
  { code: "YER", name: "Yemeni Rial" },
  { code: "CHF", name: "Swiss Franc" },
  { code: "CAD", name: "Canadian Dollar" },
  { code: "AUD", name: "Australian Dollar" },
  { code: "NZD", name: "New Zealand Dollar" },
  { code: "INR", name: "Indian Rupee" },
  { code: "PKR", name: "Pakistani Rupee" },
  { code: "BDT", name: "Bangladeshi Taka" },
  { code: "KRW", name: "South Korean Won" },
  { code: "SGD", name: "Singapore Dollar" },
  { code: "HKD", name: "Hong Kong Dollar" },
  { code: "THB", name: "Thai Baht" },
  { code: "MYR", name: "Malaysian Ringgit" },
  { code: "IDR", name: "Indonesian Rupiah" },
  { code: "PHP", name: "Philippine Peso" },
  { code: "VND", name: "Vietnamese Dong" },
  { code: "ZAR", name: "South African Rand" },
  { code: "NGN", name: "Nigerian Naira" },
  { code: "RUB", name: "Russian Ruble" },
  { code: "UAH", name: "Ukrainian Hryvnia" },
  { code: "BRL", name: "Brazilian Real" },
  { code: "MXN", name: "Mexican Peso" },
  { code: "ARS", name: "Argentine Peso" },
  { code: "CLP", name: "Chilean Peso" },
  { code: "COP", name: "Colombian Peso" },
  { code: "PEN", name: "Peruvian Sol" }
];

// إضافة العملات إلى القوائم
countries.forEach(country => {
  const option1 = document.createElement("option");
  const option2 = document.createElement("option");

  option1.value = country.code;
  option2.value = country.code;

  option1.textContent = `${country.code} (${country.name})`;
  option2.textContent = `${country.code} (${country.name})`;

  fromCurrencyElement.appendChild(option1);
  toCurrencyElement.appendChild(option2);
});

// العملات الافتراضية
fromCurrencyElement.value = "USD";
toCurrencyElement.value = "EGP";

// جلب سعر الصرف
const getExchangeRate = async () => {
  try {
    const amount = parseFloat(fromAmountElement.value) || 0;
    const fromCurrency = fromCurrencyElement.value;
    const toCurrency = toCurrencyElement.value;

    const response = await fetch(
      `https://api.exchangerate-api.com/v4/latest/${fromCurrency}`
    );

    if (!response.ok) {
      throw new Error("فشل الاتصال بالخادم");
    }

    const data = await response.json();

    const conversionRate = data.rates[toCurrency];

    if (!conversionRate) {
      throw new Error("العملة غير مدعومة");
    }

    const convertedAmount = amount * conversionRate;

    convertedAmountElement.value = convertedAmount.toFixed(2);

    resultElement.textContent =
      `${amount} ${fromCurrency} = ${convertedAmount.toFixed(2)} ${toCurrency}`;
  } catch (error) {
    console.error(error);
    resultElement.textContent = "حدث خطأ أثناء جلب سعر الصرف";
  }
};

// الأحداث
fromAmountElement.addEventListener("input", getExchangeRate);
fromCurrencyElement.addEventListener("change", getExchangeRate);
toCurrencyElement.addEventListener("change", getExchangeRate);
window.addEventListener("load", getExchangeRate);