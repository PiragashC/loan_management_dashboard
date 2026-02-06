import { BorrowerPipeline } from "./BorrowerPipeline";
import { BorrowerDetail } from "./BorrowerDetail";
import { BrokerOverview } from "./BrokerOverview";
import { Card } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export function Dashboard() {
    return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:h-full p-4 lg:p-6 lg:overflow-hidden">
            {/* Left Panel: 3 cols */}
            <div className="lg:col-span-3 h-[500px] lg:h-full overflow-hidden flex flex-col">
                <Card className="h-full p-4 flex flex-col shadow-md border-t-4 border-t-blue-200 dark:border-t-blue-900 bg-white/50 backdrop-blur-sm dark:bg-slate-900/50">
                    <h2 className="text-lg font-bold mb-4 px-1">Pipeline</h2>
                    <BorrowerPipeline />
                </Card>
            </div>

            {/* Middle Panel: 6 cols */}
            <div className="lg:col-span-6 h-auto min-h-[500px] lg:h-full lg:overflow-hidden flex flex-col order-first lg:order-none mb-6 lg:mb-0">
                <Card className="h-full p-4 lg:p-6 flex flex-col shadow-xl border-t-4 border-t-blue-600 bg-white dark:bg-slate-900">
                    <BorrowerDetail />
                </Card>
            </div>

            {/* Right Panel: 3 cols */}
            <div className="lg:col-span-3 h-full overflow-hidden flex flex-col">
                {/* Desktop View */}
                <div className="hidden lg:flex flex-col h-full">
                    <Card className="h-full p-4 flex flex-col shadow-md border-t-4 border-t-blue-200 dark:border-t-blue-900 bg-white/50 backdrop-blur-sm dark:bg-slate-900/50">
                        <BrokerOverview />
                    </Card>
                </div>

                {/* Mobile View - Accordion */}
                <div className="lg:hidden mt-0">
                    <Accordion type="single" collapsible className="w-full bg-card rounded-lg border shadow-sm">
                        <AccordionItem value="broker-info" className="border-b-0">
                            <AccordionTrigger className="px-4 py-3 bg-muted/50 hover:bg-muted hover:no-underline rounded-t-lg font-semibold text-base transition-colors">
                                Broker Overview & Workflow
                            </AccordionTrigger>
                            <AccordionContent className="p-4 h-[600px] overflow-y-auto">
                                <BrokerOverview />
                            </AccordionContent>
                        </AccordionItem>
                    </Accordion>
                </div>
            </div>
        </div>
    )
}
