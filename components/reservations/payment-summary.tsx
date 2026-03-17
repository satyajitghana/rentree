import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ReceiptIcon } from "lucide-react"

type PaymentSummaryProps = {
  depositPaid: number
  remainingAmount: number
  totalAmount: number
  adjustedAmount?: number | null
  creditAmount?: number | null
}

export function PaymentSummary({
  depositPaid,
  remainingAmount,
  totalAmount,
  adjustedAmount,
  creditAmount,
}: PaymentSummaryProps) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <ReceiptIcon className="size-4 text-muted-foreground" />
          <CardTitle>Payment Summary</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="space-y-2 text-sm">
        <div className="flex justify-between">
          <span className="text-muted-foreground">Deposit paid</span>
          <span className="font-medium text-green-600">
            ${depositPaid.toLocaleString()}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Remaining</span>
          <span>${remainingAmount.toLocaleString()}</span>
        </div>
        {adjustedAmount != null && adjustedAmount !== totalAmount && (
          <div className="flex justify-between">
            <span className="text-muted-foreground">Adjusted amount</span>
            <span className="font-medium text-amber-600">
              ${adjustedAmount.toLocaleString()}
            </span>
          </div>
        )}
        {creditAmount != null && creditAmount > 0 && (
          <div className="flex justify-between">
            <span className="text-muted-foreground">Credit</span>
            <span className="font-medium text-blue-600">
              ${creditAmount.toLocaleString()}
            </span>
          </div>
        )}
        <div className="flex justify-between border-t pt-2">
          <span className="font-medium">Total</span>
          <span className="font-display text-lg font-semibold">
            ${(adjustedAmount ?? totalAmount).toLocaleString()}
          </span>
        </div>
      </CardContent>
    </Card>
  )
}
