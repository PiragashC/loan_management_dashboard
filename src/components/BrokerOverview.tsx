import { mockBrokerInfo, mockOnboardingWorkflow } from "@/api/mockData";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Phone, Mail, MessageSquare } from "lucide-react";
import { Label } from "@/components/ui/label";

export function BrokerOverview() {
    return (
        <div className="flex flex-col h-full space-y-6">
            <div className="space-y-4">
                <div>
                    <h3 className="font-semibold text-lg">{mockBrokerInfo.name}</h3>
                    <p className="text-sm text-muted-foreground">Lead Broker</p>
                </div>

                <div className="grid grid-cols-3 gap-2">
                    <StatBox label="Deals" value={mockBrokerInfo.deals} />
                    <StatBox label="Appr. Rate" value={mockBrokerInfo.approval_rate} />
                    <StatBox label="Pending" value={`$${mockBrokerInfo.pending.toLocaleString()}`} />
                </div>

                <div className="flex w-full">
                    <Button variant="outline" className="flex-1 rounded-r-none border-r-0 h-9 gap-2 px-2">
                        <Phone className="w-4 h-4" /> <span className="hidden xl:inline text-xs">Call</span>
                    </Button>
                    <Button variant="outline" className="flex-1 rounded-none border-x-0 h-9 gap-2 px-2">
                        <Mail className="w-4 h-4" /> <span className="hidden xl:inline text-xs">Email</span>
                    </Button>
                    <Button variant="outline" className="flex-1 rounded-l-none border-l-0 h-9 gap-2 px-2">
                        <MessageSquare className="w-4 h-4" /> <span className="hidden xl:inline text-xs">Chat</span>
                    </Button>
                </div>
            </div>

            <Separator />

            <div className="space-y-4 flex-grow overflow-y-auto pr-2">
                <h4 className="font-semibold text-xs uppercase tracking-wider text-muted-foreground">Onboarding Workflow</h4>
                <div className="relative pl-6 border-l-2 border-muted space-y-6 ml-2 my-2">
                    {mockOnboardingWorkflow.map((step, i) => (
                        <div key={i} className="relative">
                            <div className="absolute -left-[29px] top-1.5 h-3 w-3 rounded-full bg-primary ring-4 ring-background" />
                            <p className="text-sm font-medium leading-none">{step}</p>
                            <p className="text-xs text-muted-foreground mt-1">Completed</p>
                        </div>
                    ))}
                </div>
            </div>

            <div className="pt-4 border-t flex items-center justify-between mt-auto">
                <div className="flex flex-col">
                    <Label htmlFor="ai-assist" className="font-semibold cursor-pointer">E Ardsassist</Label>
                    <span className="text-xs text-muted-foreground">Enable AI recommendations</span>
                </div>
                <Switch id="ai-assist" />
            </div>
        </div>
    )
}

function StatBox({ label, value }: { label: string, value: string | number }) {
    return (
        <div className="bg-muted/30 p-2 rounded border text-center">
            <div className="text-lg font-bold text-primary">{value}</div>
            <div className="text-[10px] uppercase text-muted-foreground font-semibold truncate">{label}</div>
        </div>
    )
}
