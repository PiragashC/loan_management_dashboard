import { useAppStore } from "@/store/useAppStore";
import { mockBorrowerDetails } from "@/api/mockData";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { AlertTriangle, Mail, Phone, ShieldAlert } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

export function BorrowerDetail() {
    const { selectedBorrowerId } = useAppStore();

    if (!selectedBorrowerId) {
        return (
            <div className="flex h-full items-center justify-center text-muted-foreground p-8 border rounded-lg border-dashed">
                <div className="text-center">
                    <p className="text-lg font-medium">No Borrower Selected</p>
                    <p className="text-sm">Select a borrower from the pipeline to view details.</p>
                </div>
            </div>
        );
    }

    const borrower = mockBorrowerDetails[selectedBorrowerId];

    if (!borrower) {
        return <div className="p-4 text-destructive">Borrower detail not found</div>;
    }

    return (
        <div className="flex flex-col h-full overflow-y-auto space-y-6 pr-2">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                <div className="space-y-1">
                    <h2 className="text-2xl font-bold tracking-tight">{borrower.name}</h2>
                    <div className="flex flex-col text-sm text-muted-foreground space-y-1">
                        <span className="flex items-center gap-2"><Mail className="w-3.5 h-3.5" /> {borrower.email}</span>
                        <span className="flex items-center gap-2"><Phone className="w-3.5 h-3.5" /> {borrower.phone}</span>
                    </div>
                </div>
                <div className="flex flex-col items-start sm:items-end gap-2">
                    <Badge className="text-sm px-3 py-1 bg-blue-100 text-blue-800 hover:bg-blue-200 border-blue-200" variant="secondary">{borrower.status}</Badge>
                    <div className="text-xl font-semibold text-primary">${borrower.loan_amount.toLocaleString()}</div>
                </div>
            </div>

            {/* AI Explainability */}
            <Card className="overflow-hidden border-blue-100 dark:border-blue-900 shadow-sm">
                <CardHeader className="py-3 px-4 bg-blue-50/50 dark:bg-blue-900/10 border-b">
                    <h3 className="font-semibold text-sm flex items-center gap-2 text-blue-900 dark:text-blue-100">
                        ⚡ AI Analysis
                    </h3>
                </CardHeader>
                <CardContent className="p-0">
                    <Accordion type="multiple" defaultValue={["flags"]} className="w-full">
                        <AccordionItem value="flags" className="border-b-0">
                            <AccordionTrigger className="px-4 py-3 hover:no-underline text-sm text-muted-foreground">
                                View Risks & Warnings
                            </AccordionTrigger>
                            <AccordionContent className="px-4 pb-4">
                                <div className="space-y-2">
                                    {borrower.ai_flags.length > 0 ? (
                                        borrower.ai_flags.map((flag, i) => (
                                            <div key={i} className="flex items-center gap-2 text-red-600 dark:text-red-400 text-sm font-medium bg-red-50 dark:bg-red-950/30 p-2.5 rounded border border-red-100 dark:border-red-900">
                                                <AlertTriangle className="w-4 h-4 shrink-0" />
                                                {flag}
                                            </div>
                                        ))
                                    ) : (
                                        <div className="text-sm text-green-600 flex items-center gap-2 p-2 bg-green-50 rounded">
                                            No issues detected.
                                        </div>
                                    )}
                                </div>
                            </AccordionContent>
                        </AccordionItem>
                    </Accordion>
                </CardContent>
                <div className="p-4 flex flex-wrap gap-2 border-t bg-muted/5 sm:justify-between">
                    <div className="flex gap-2">
                        <Button size="sm" variant="outline" className="h-8" onClick={() => console.log("Request Docs clicked")}>Request Docs</Button>
                        <Button size="sm" variant="outline" className="h-8" onClick={() => console.log("Send to Valuer clicked")}>Send to Valuer</Button>
                    </div>
                    <Button size="sm" className="h-8 bg-blue-600 hover:bg-blue-700" onClick={() => console.log("Approve clicked")}>Approve</Button>
                </div>
            </Card>

            {/* Loan Summary */}
            <div className="space-y-4">
                <h3 className="font-semibold text-lg">Loan Summary</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm bg-muted/10 p-4 rounded-lg border">
                    <div className="space-y-1">
                        <div className="text-muted-foreground text-xs uppercase tracking-wide">Employment</div>
                        <div className="font-medium">{borrower.employment}</div>
                    </div>
                    <div className="space-y-1">
                        <div className="text-muted-foreground text-xs uppercase tracking-wide">Income</div>
                        <div className="font-medium">${borrower.income.toLocaleString()}</div>
                    </div>
                    <div className="space-y-1">
                        <div className="text-muted-foreground text-xs uppercase tracking-wide">Credit Score</div>
                        <div className="font-medium">{borrower.credit_score}</div>
                    </div>
                    <div className="space-y-1">
                        <div className="text-muted-foreground text-xs uppercase tracking-wide">Existing Loan</div>
                        <div className="font-medium">${borrower.existing_loan.toLocaleString()}</div>
                    </div>
                    <div className="space-y-1 col-span-1 sm:col-span-2 border-t pt-3 mt-1">
                        <div className="text-muted-foreground text-xs uppercase tracking-wide">Source of Funds</div>
                        <div className="font-medium">{borrower.source_of_funds}</div>
                    </div>
                </div>

                {/* Risk Signal */}
                {borrower.risk_signal && borrower.risk_signal !== "None" && (
                    <div className="flex items-start gap-3 p-4 rounded-md bg-orange-50 text-orange-900 border border-orange-200 shadow-sm">
                        <ShieldAlert className="w-5 h-5 shrink-0 mt-0.5 text-orange-600" />
                        <div>
                            <p className="font-semibold text-sm">Risk Signal Detected</p>
                            <p className="text-sm opacity-90">{borrower.risk_signal}</p>
                        </div>
                    </div>
                )}

                {(borrower.risk_signal !== "None" || borrower.ai_flags.length > 0) && (
                    <Button
                        className="w-full py-6 mt-4 text-base font-semibold shadow-md"
                        size="lg"
                        variant="default"
                        onClick={() => console.log("Escalate clicked")}
                    >
                        Escalate to Credit Committee
                    </Button>
                )}
            </div>
        </div>
    );
}
