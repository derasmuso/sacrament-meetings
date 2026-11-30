import type { SacramentMeeting } from './types';

export const meetingTypeLabels: Record<SacramentMeeting['meetingType'], string> = {
    regular: 'Sacrament Meeting',
    testimony: 'Fast and Testimony Meeting',
    stake: 'Stake Conference',
    general: 'General Conference',
    special: 'Special Program',
};

export function formatMeetingDate(isoDate: string): string {
    return new Date(isoDate).toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        timeZone: 'UTC',
    });
}