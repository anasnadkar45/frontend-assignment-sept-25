import ClientPage from '@/components/EventManagement/ClientPage';
const page = async ({ params }: { params: Promise<{ year: string; month: string; day: string }> }) => {

    return (
        <ClientPage year={(await params).year} month={(await params).month} day={(await params).day}/>
    )
}

export default page