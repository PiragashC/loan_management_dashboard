import { useAppStore } from "@/store/useAppStore";
import { mockPipeline, type Borrower } from "@/api/mockData";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

export function BorrowerPipeline() {
    const { activeTab, setActiveTab, selectedBorrowerId, setSelectedBorrowerId } = useAppStore();

    const handleTabChange = (value: string) => {
        setActiveTab(value as "new" | "in_review" | "approved");
    };

    const currentList = mockPipeline[activeTab];

    return (
        <div className="flex flex-col h-full space-y-4">
            <Tabs value={activeTab} onValueChange={handleTabChange} className="w-full">
                <TabsList className="grid w-full grid-cols-3 h-auto p-1">
                    <TabsTrigger value="new" className="px-0 sm:px-2 text-[11px] sm:text-xs xl:text-sm truncate">New</TabsTrigger>
                    <TabsTrigger value="in_review" className="px-0 sm:px-2 text-[11px] sm:text-xs xl:text-sm truncate">In Review</TabsTrigger>
                    <TabsTrigger value="approved" className="px-0 sm:px-2 text-[11px] sm:text-xs xl:text-sm truncate">Approved</TabsTrigger>
                </TabsList>
            </Tabs>

            <div className="flex flex-col space-y-2 flex-grow overflow-y-auto">
                {currentList.length === 0 ? (
                    <div className="p-4 text-center text-muted-foreground text-sm">No items found</div>
                ) : (
                    currentList.map((borrower) => (
                        <BorrowerCard
                            key={borrower.id}
                            borrower={borrower}
                            isSelected={selectedBorrowerId === borrower.id}
                            onClick={() => setSelectedBorrowerId(borrower.id)}
                        />
                    ))
                )}
            </div>

            <div className="pt-4 border-t mt-auto">
                <h4 className="text-xs font-bold text-muted-foreground mb-3 tracking-wider">F-SANATISED ACTIVE</h4>
                <RadioGroup defaultValue="option-one">
                    <div className="flex items-center space-x-2">
                        <RadioGroupItem value="option-one" id="option-one" />
                        <Label htmlFor="option-one" className="text-sm">Standard Filtering</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                        <RadioGroupItem value="option-two" id="option-two" />
                        <Label htmlFor="option-two" className="text-sm">Strict Filtering</Label>
                    </div>
                </RadioGroup>
            </div>
        </div>
    );
}

function BorrowerCard({ borrower, isSelected, onClick }: { borrower: Borrower, isSelected: boolean, onClick: () => void }) {
    return (
        <div
            onClick={onClick}
            className={cn(
                "cursor-pointer rounded-lg border p-3 transition-colors hover:bg-muted/50",
                isSelected ? "bg-muted border-primary/50" : "bg-card"
            )}
        >
            <div className="flex justify-between items-start">
                <div>
                    <h3 className="font-semibold text-sm">{borrower.name}</h3>
                    <p className="text-xs text-muted-foreground">{borrower.loan_type}</p>
                </div>
                <div className="text-right">
                    <p className="font-medium text-sm">${borrower.amount.toLocaleString()}</p>
                </div>
            </div>
            <div className="mt-2 text-right">
                <Badge variant={getBadgeVariant(borrower.status)}>{borrower.status}</Badge>
            </div>
        </div>
    )
}

function getBadgeVariant(status: string): "default" | "secondary" | "destructive" | "outline" {
    switch (status) {
        case "New": return "default";
        case "In Review": return "secondary";
        case "Renew": return "outline";
        case "Approved": return "default"; // Custom classes can be added if needed
        default: return "secondary";
    }
}
