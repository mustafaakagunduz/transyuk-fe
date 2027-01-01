// src/app/dashboard/messages/load/[loadId]/page.tsx
import { useParams } from 'react-router';
import LoadMessagingContent from './LoadMessagingContent';

export default function LoadMessagingPage() {
    const { loadId = '' } = useParams();

    return <LoadMessagingContent loadId={loadId} />;
}
