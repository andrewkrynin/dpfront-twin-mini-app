import ChatPageWrapper from './ChatPageWrapper';

export default function ChatPage({ params }: { params: Promise<{ id: string }> }) {
	return <ChatPageWrapper params={params} />;
}
