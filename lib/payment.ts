// How customers pay. Fill these in and they appear on the order confirmation and at checkout.
// Anything left empty ("") is simply not shown.
export const PAYMENT = {
  mpaisa: {
    // The number customers send M-PAiSA to, and the name it is registered under.
    number: "+679 918 5157",
    name: "Leon Jackson Cokanasiga",
  },
  bank: {
    bankName: "",
    accountName: "",
    accountNumber: "",
    branch: "",
  },
}

export const hasMpaisa = Boolean(PAYMENT.mpaisa.number)
export const hasBank = Boolean(PAYMENT.bank.accountNumber)
export const hasPaymentDetails = hasMpaisa || hasBank
