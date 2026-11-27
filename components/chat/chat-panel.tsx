"use client";

import type { Ref, SubmitEvent } from "react";
import type { LoadedMessage } from "@/lib/api/messages";
import { ArrowLeft, MessagesSquare, MoreHorizontal, Trash2 } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { PresenceDot, PresenceLabel } from "@/components/ui/presence";
import { MessageComposer } from "@/components/chat/message-composer";
import { MessageList, type MessageListHandle } from "@/components/chat/message-list";
import type { ReplyTarget, Room } from "@/types/chat";

type ChatPanelProps = {
	room: Room | null;
	userId: string | number | null;
	messages: LoadedMessage[];
	isLoadingMessages: boolean;
	message: string;
	onMessageChange: (value: string) => void;
	onSend: (event: SubmitEvent<HTMLFormElement>) => void;
	isSending: boolean;
	messageError: string;
	userName: string;
	replyTarget: ReplyTarget | null;
	onReply: (target: ReplyTarget) => void;
	onCancelReply: () => void;
	onBack: () => void;
	onDelete: () => void;
	messageListRef?: Ref<MessageListHandle>;
};

function EmptyState() {
	return (
		<div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 py-16 text-center">
			<div className="flex size-14 items-center justify-center rounded-2xl border bg-muted/50">
				<MessagesSquare className="size-6 text-muted-foreground" aria-hidden="true" />
			</div>
			<div className="space-y-1.5">
				<h1 className="text-base font-semibold">Select a conversation</h1>
				<p className="mx-auto max-w-xs text-sm text-muted-foreground">
					Pick a chat from the list or start a new one to begin messaging.
				</p>
			</div>
		</div>
	);
}

export function ChatPanel({
	room,
	userId,
	messages,
	isLoadingMessages,
	message,
	onMessageChange,
	onSend,
	isSending,
	messageError,
	userName,
	replyTarget,
	onReply,
	onCancelReply,
	onBack,
	onDelete,
	messageListRef,
}: ChatPanelProps) {
	return (
		<section className={`min-h-0 min-w-0 flex-1 flex-col md:flex ${room ? "flex" : "hidden"}`}>
			{room ? (
				<>
					<div className="flex h-14 shrink-0 items-center justify-between gap-3 border-b px-3 md:px-6">
						<div className="flex min-w-0 flex-1 items-center gap-3">
							<Button
								type="button"
								variant="ghost"
								size="icon"
								className="md:hidden"
								onClick={onBack}
								aria-label="Back to conversations"
								title="Back to conversations"
							>
								<ArrowLeft className="size-4" />
							</Button>
							<Avatar size="lg">
								<AvatarFallback className="text-sm font-semibold">
									{room.initials}
								</AvatarFallback>
								<PresenceDot userId={room.opponentId} />
							</Avatar>
							<div className="min-w-0 flex-1">
								<h1 className="truncate text-sm font-semibold">{room.name}</h1>
								<PresenceLabel userId={room.opponentId} fallback="Active conversation" className="text-xs text-muted-foreground" />
							</div>
						</div>
						<DropdownMenu>
							<DropdownMenuTrigger
								type="button"
								aria-label="Conversation actions"
								className="flex size-8 shrink-0 items-center justify-center rounded-lg outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
							>
								<MoreHorizontal className="size-4" aria-hidden="true" />
							</DropdownMenuTrigger>
							<DropdownMenuContent align="end" className="w-48">
								<DropdownMenuItem variant="destructive" onClick={onDelete}>
									<Trash2 className="size-4" aria-hidden="true" />
									Delete conversation
								</DropdownMenuItem>
							</DropdownMenuContent>
						</DropdownMenu>
					</div>

					<MessageList
						ref={messageListRef}
						roomId={room.id}
						roomName={room.name}
						userName={userName}
						messages={messages}
						userId={userId}
						isLoading={isLoadingMessages}
						onReply={onReply}
					/>
					<MessageComposer
						value={message}
						onValueChange={onMessageChange}
						onSubmit={onSend}
						isSending={isSending}
						error={messageError}
						replyTarget={replyTarget}
						onCancelReply={onCancelReply}
					/>
				</>
			) : (
				<EmptyState />
			)}
		</section>
	);
}
