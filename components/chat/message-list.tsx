"use client";

import { useEffect, useImperativeHandle, useRef, type Ref } from "react";
import { LoaderCircle, MessageSquare, Reply } from "lucide-react";
import type { LoadedMessage } from "@/lib/api/messages";
import { ENCRYPTED_PLACEHOLDER } from "@/lib/chat/rooms";
import { formatMessageDate, formatMessageTime } from "@/lib/format/datetime";
import { Button } from "@/components/ui/button";
import type { ReplyTarget } from "@/types/chat";

export type MessageListHandle = {
	/** Paksa daftar menempel ke bawah — dipakai setelah pengguna mengirim pesan. */
	scrollToBottom: () => void;
};

type MessageListProps = {
	roomId: string | null;
	roomName: string;
	userName: string;
	messages: LoadedMessage[];
	userId: string | number | null;
	isLoading: boolean;
	onReply: (target: ReplyTarget) => void;
	ref?: Ref<MessageListHandle>;
};

/** Jarak dari bawah yang masih dianggap "menempel di bawah", dalam piksel. */
const NEAR_BOTTOM_THRESHOLD = 80;

function isOwnMessage(message: LoadedMessage, userId: string | number | null) {
	return String(message.sender_id) === String(userId);
}

function sameDay(a: string, b: string) {
	return new Date(a).toDateString() === new Date(b).toDateString();
}

export function MessageList({ roomId, roomName, userName, messages, userId, isLoading, onReply, ref }: MessageListProps) {
	const containerRef = useRef<HTMLDivElement | null>(null);
	const isNearBottomRef = useRef(true);

	useImperativeHandle(ref, () => ({
		scrollToBottom() {
			isNearBottomRef.current = true;
			const container = containerRef.current;
			if (container) container.scrollTop = container.scrollHeight;
		},
	}), []);

	// Ganti room berarti mulai dari bawah lagi. Efek ini sengaja diletakkan sebelum
	// efek gulir di bawah supaya flag-nya sudah benar saat pesan baru dipasang.
	useEffect(() => {
		isNearBottomRef.current = true;
	}, [roomId]);

	useEffect(() => {
		const container = containerRef.current;
		// Jangan tarik paksa ke bawah kalau pengguna sedang membaca pesan lama.
		if (!container || !isNearBottomRef.current) return;

		container.scrollTop = container.scrollHeight;
	}, [messages]);

	function handleScroll() {
		const container = containerRef.current;
		if (!container) return;

		isNearBottomRef.current =
			container.scrollHeight - container.scrollTop - container.clientHeight < NEAR_BOTTOM_THRESHOLD;
	}

	return (
		<div
			ref={containerRef}
			onScroll={handleScroll}
			className="flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain bg-message-background p-4 md:p-8"
		>
			{isLoading && (
				<div role="status" className="flex items-center justify-center py-4 text-muted-foreground">
					<LoaderCircle className="size-5 animate-spin" aria-hidden="true" />
					<span className="sr-only">Loading messages...</span>
				</div>
			)}
			{!isLoading && messages.length === 0 && (
				<div className="m-auto flex flex-col items-center gap-3 px-6 py-10 text-center">
					<div className="flex size-10 items-center justify-center rounded-xl border bg-card">
						<MessageSquare className="size-5 text-muted-foreground" aria-hidden="true" />
					</div>
					<p className="text-sm text-muted-foreground">Start a secure conversation with {roomName}.</p>
				</div>
			)}
			{messages.map((message, index) => {
				const previousMessage = messages[index - 1];
				const nextMessage = messages[index + 1];
				const isNewDate = !previousMessage || !sameDay(previousMessage.created_at, message.created_at);
				const isOwn = isOwnMessage(message, userId);
				const continuesGroup = Boolean(previousMessage)
					&& !isNewDate
					&& isOwnMessage(previousMessage, userId) === isOwn;
				const isLastOfGroup = !nextMessage
					|| isOwnMessage(nextMessage, userId) !== isOwn
					|| !sameDay(nextMessage.created_at, message.created_at);
				const repliedMessage = message.reply_to_message_id
					? messages.find((candidate) => candidate.id === message.reply_to_message_id)
					: undefined;
				const repliedText = repliedMessage && "text" in repliedMessage && typeof repliedMessage.text === "string"
					? repliedMessage.text
					: "Message not available";
				const repliedSender = repliedMessage
					? isOwnMessage(repliedMessage, userId) ? "You" : roomName
					: "Message not available";
				const replyTarget = {
					id: message.id,
					senderId: message.sender_id,
					senderName: isOwn ? userName || "You" : roomName,
					plaintext: "text" in message && typeof message.text === "string" ? message.text : "Pesan tidak tersedia",
				};

				return (
					<div key={message.id} className={isNewDate ? "mt-4" : continuesGroup ? "mt-0.5" : "mt-3"}>
						{isNewDate && (
							<div className="mx-auto mb-4 w-fit rounded-full border bg-card px-3 py-1 text-[11px] font-medium text-muted-foreground">
								{formatMessageDate(message.created_at)}
							</div>
						)}
						<div className={`group/msg flex items-end gap-1 ${isOwn ? "justify-end" : "justify-start"}`}>
							{!isOwn && (
								<Button
									type="button"
									variant="ghost"
									size="icon-xs"
									className="mb-1 shrink-0 opacity-0 transition-opacity focus-visible:opacity-100 group-hover/msg:opacity-100"
									aria-label={`Reply to ${roomName}`}
									title="Reply"
									onClick={() => onReply(replyTarget)}
								>
									<Reply className="size-3.5" aria-hidden="true" />
								</Button>
							)}
							<div
								className={`
									max-w-[75%] rounded-2xl px-3.5 py-2 text-sm shadow-xs
									${isOwn
										? `bg-primary text-primary-foreground ${isLastOfGroup ? "rounded-br-md" : ""}`
										: `bg-bubble text-foreground ring-1 ring-border ${isLastOfGroup ? "rounded-bl-md" : ""}`
									}
								`}
								title="Double-click to reply"
								onDoubleClick={() => onReply(replyTarget)}
							>
								{message.reply_to_message_id ? (
									<div className={`mb-2 border-l-2 pl-2 text-xs ${isOwn ? "border-primary-foreground/40 text-primary-foreground/75" : "border-muted-foreground/40 text-muted-foreground"}`}>
										<p className="font-semibold">{repliedSender}</p>
										<p className="line-clamp-2 whitespace-pre-wrap wrap-anywhere">{repliedText}</p>
									</div>
								) : null}
								<div className="flex items-end gap-2">
									<p className="whitespace-pre-wrap wrap-anywhere leading-relaxed">
										{"text" in message ? message.text : ENCRYPTED_PLACEHOLDER}
									</p>

									<time
										className={`shrink-0 text-[10px] tabular-nums ${isOwn ? "text-primary-foreground/60" : "text-muted-foreground"}`}
										dateTime={message.created_at}
									>
										{formatMessageTime(message.created_at)}
									</time>
								</div>
							</div>
							{isOwn && (
								<Button
									type="button"
									variant="ghost"
									size="icon-xs"
									className="mb-1 shrink-0 opacity-0 transition-opacity focus-visible:opacity-100 group-hover/msg:opacity-100"
									aria-label="Reply to this message"
									title="Reply"
									onClick={() => onReply(replyTarget)}
								>
									<Reply className="size-3.5" aria-hidden="true" />
								</Button>
							)}
						</div>
					</div>
				);
			})}
		</div>
	);
}
