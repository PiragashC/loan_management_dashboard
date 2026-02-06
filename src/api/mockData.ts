export interface Borrower {
    id: string;
    name: string;
    loan_type: string;
    amount: number;
    status: "New" | "In Review" | "Renew" | "Approved";
}

export interface BorrowerDetail extends Borrower {
    email: string;
    phone: string;
    loan_amount: number;
    employment: string;
    income: number;
    existing_loan: number;
    credit_score: number;
    source_of_funds: string;
    risk_signal: string;
    ai_flags: string[];
}

export const mockPipeline: Record<string, Borrower[]> = {
    new: [
        { id: "1", name: "Sarah Dunn", loan_type: "Home Loan", amount: 300000, status: "Renew" },
        { id: "3", name: "Lisa Carter", loan_type: "Home Loan", amount: 450000, status: "New" }
    ],
    in_review: [
        { id: "2", name: "Alan Matthews", loan_type: "Personal Loan", amount: 20000, status: "In Review" }
    ],
    approved: []
};

// Expanded mock details to cover all IDs
export const mockBorrowerDetails: Record<string, BorrowerDetail> = {
    "1": {
        id: "1",
        name: "Sarah Dunn",
        email: "sarah.dunn@example.com",
        phone: "(355)123-4557",
        loan_amount: 300000,
        amount: 300000,
        loan_type: "Home Loan",
        status: "In Review", // Keeping consistent with sample response
        employment: "At Tech Company",
        income: 120000,
        existing_loan: 240000,
        credit_score: 720,
        source_of_funds: "Declared",
        risk_signal: "Missing Source of Funds declaration",
        ai_flags: ["Income Inconsistent with Bank statements", "High Debt-to-Income Ratio detected"]
    },
    "2": {
        id: "2",
        name: "Alan Matthews",
        email: "alan.matt@example.com",
        phone: "(355)999-8888",
        loan_amount: 20000,
        amount: 20000,
        loan_type: "Personal Loan",
        status: "In Review",
        employment: "Self Employed",
        income: 80000,
        existing_loan: 0,
        credit_score: 650,
        source_of_funds: "Savings",
        risk_signal: "None",
        ai_flags: []
    },
    "3": {
        id: "3",
        name: "Lisa Carter",
        email: "lisa.c@example.com",
        phone: "(355)777-6666",
        loan_amount: 450000,
        amount: 450000,
        loan_type: "Home Loan",
        status: "New",
        employment: "Teacher",
        income: 95000,
        existing_loan: 10000,
        credit_score: 780,
        source_of_funds: "Sale of Property",
        risk_signal: "None",
        ai_flags: []
    }
};

export const mockBrokerInfo = {
    name: "Robert Turner",
    deals: 16,
    approval_rate: "75%",
    pending: 7660
};

export const mockOnboardingWorkflow = [
    "Deal Intake",
    "IDV & Credit Check",
    "Document Upload",
    "AI Validation",
    "Credit Committee",
    "Approval & Docs",
    "Funder Syndication"
];
