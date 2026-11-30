import { Suspense } from 'react';
import type { Metadata, ResolvingMetadata } from 'next';
import { notFound } from 'next/navigation';
import { fetchMeeting } from '@/lib/api';
import MeetingDetail from '@/components/MeetingDetail';
import PrintButton from '@/components/PrintButton';
import { meetingTypeLabels, formatMeetingDate } from '@/lib/format';

type Params = PageProps<'/meetings/[id]'>['params'];

// Per-meeting title, description, and link-preview (Open Graph) tags
export async function generateMetadata(
    { params }: PageProps<'/meetings/[id]'>,
    parent: ResolvingMetadata,
): Promise<Metadata> {
    const { id } = await params;
    const meeting = await fetchMeeting(id);

    if (!meeting) {
        return {
            title: 'Meeting Not Found',
            description: 'This sacrament meeting agenda could not be found.',
            robots: { index: false },
        };
    }

    const typeLabel = meetingTypeLabels[meeting.meetingType];
    const longDate = formatMeetingDate(meeting.date);
    const title = `${typeLabel} - ${longDate}`;
    const description = `Hymns, speakers, and program for the ${typeLabel.toLowerCase()} on ${longDate}.`;
    const path = `/meetings/${meeting.id}`;
    const parentImages = (await parent).openGraph?.images ?? [];

    return {
        title,
        description,
        alternates: {
            canonical: path,
        },
        openGraph: {
            title,
            description,
            url: path,
            siteName: 'Lakeview 9th Ward',
            type: 'website',
            images: parentImages,
        },
    };
}

export default function MeetingPage({ params }: PageProps<'/meetings/[id]'>) {
    return (
        <Suspense fallback={<MeetingDetailSkeleton />}>
            <MeetingContent params={params} />
        </Suspense>
    );
}

async function MeetingContent({ params }: { params: Params }) {
    const { id } = await params;
    const meeting = await fetchMeeting(id);

    if (!meeting) notFound();

    return (
        <>
            <div className="max-w-2xl mx-auto mb-4 flex justify-end print:hidden">
                <PrintButton />
            </div>
            <MeetingDetail meeting={meeting} />
        </>
    );
}
function MeetingDetailSkeleton() {
    return (
        <div
            role="status"
            className="max-w-2xl mx-auto p-6 bg-white rounded shadow animate-pulse"
        >
            <span className="sr-only">Loading meeting…</span>
            <div className="h-8 w-2/3 mx-auto bg-gray-200 rounded mb-3" />
            <div className="h-4 w-1/3 mx-auto bg-gray-200 rounded mb-8" />
            {Array.from({ length: 8 }, (_, i) => (
                <div key={i} className="h-4 bg-gray-200 rounded mb-3" />
            ))}
        </div>
    );
}

