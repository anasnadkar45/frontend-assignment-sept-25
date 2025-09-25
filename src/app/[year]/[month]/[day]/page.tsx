import EventManagement from '@/components/EventManagement/EventManagement'
import Sidebar from '@/components/global/Sidebar';
import { ModeToggle } from '@/components/ModeToggle';
import { ScrollArea } from '@/components/ui/scroll-area';
const page = async ({ params }: { params: Promise<{ year: string; month: string; day: string }> }) => {

    return (
        <div className="flex gap-4 p-4 h-screen bg-sidebar dark:bg-card">
            <Sidebar />
            <main className="flex-1 h-full border rounded-xl bg-background dark:bg-background/80">
                <ScrollArea className="h-full">
                    <EventManagement
                        year={parseInt((await params).year, 10)}
                        month={parseInt((await params).month, 10)}
                        day={parseInt((await params).day, 10)}
                    />
                </ScrollArea>
            </main>
            <div className="absolute right-7 top-7">
                <ModeToggle />
            </div>
        </div>
    )
}

export default page