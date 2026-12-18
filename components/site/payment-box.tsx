import { PAYMENT, hasBank, hasMpaisa, hasPaymentDetails } from "@/lib/payment"

function Row({ label, value }: { label: string; value: string }) {
  if (!value) return null
  return (
    <div className="flex justify-between gap-4">
      <dt className="text-ink-soft">{label}</dt>
      <dd className="text-right font-medium">{value}</dd>
    </div>
  )
}

export function PaymentBox({
  orderNumber,
  amount,
  phone,
}: {
  orderNumber?: number | string
  amount?: string
  phone: string
}) {
  return (
    <section className="mt-8 rounded-2xl bg-ink/5 p-5 text-[0.9375rem]">
      <h2 className="font-display text-lg">How to pay</h2>
      {hasPaymentDetails ? (
        <>
          <p className="mt-1 text-ink-soft">
            {amount ? `Send ${amount} by M-PAiSA` : "Pay by M-PAiSA"}
            {orderNumber ? ` and put your order number #${orderNumber} as the reference` : ""}.
          </p>
          {hasMpaisa ? (
            <div className="mt-4">
              <p className="eyebrow text-ink-soft">M-PAiSA</p>
              <dl className="mt-2 space-y-1">
                <Row label="Send to" value={PAYMENT.mpaisa.number} />
                <Row label="Name" value={PAYMENT.mpaisa.name} />
              </dl>
            </div>
          ) : null}
          {hasBank ? (
            <div className="mt-4">
              <p className="eyebrow text-ink-soft">Bank transfer</p>
              <dl className="mt-2 space-y-1">
                <Row label="Bank" value={PAYMENT.bank.bankName} />
                <Row label="Account name" value={PAYMENT.bank.accountName} />
                <Row label="Account number" value={PAYMENT.bank.accountNumber} />
                <Row label="Branch" value={PAYMENT.bank.branch} />
              </dl>
            </div>
          ) : null}
        </>
      ) : (
        <p className="mt-1 text-ink-soft">Call us on {phone} to get our M-PAiSA and bank transfer details.</p>
      )}
    </section>
  )
}
