"use client";

import { useRef, type KeyboardEvent, type SubmitEvent } from "react";
import { SendHorizontal, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { ReplyTarget } from "@/types/chat";

type MessageComposerProps = {
	value: string;
	onValueChange: (value: string) => void;
	onSubmit: (event: SubmitEvent<HTMLFormElement>) => void;
	isSending: boolean;
	error: string;
	replyTarget: ReplyTarget | null;
	onCancelReply: () => void;
};

export function MessageComposer({ value, onValueChange, onSubmit, isSending, error, replyTarget, onCancelReply }: MessageComposerProps) {
	const formRef = useRef<HTMLFormElement | null>(null);

	function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
		// Enter mengirim, Shift+Enter menambah baris. Jangan ganggu IME.
		if (event.key !== "Enter" || event.shiftKey || event.nativeEvent.isComposing) return;

		event.preventDefault();
		formRef.current?.requestSubmit();
	}

	return (
		<form ref={formRef} onSubmit={onSubmit} className="shrink-0 border-t bg-card p-3 md:p-4">
			{replyTarget && (
				<div className="mb-3 flex items-start justify-between gap-3 rounded-lg border bg-muted/50 px-3 py-2">
					<div className="min-w-0 text-xs">
						<p className="font-semibold">Replying to {replyTarget.senderName}</p>
						<p className="line-clamp-2 whitespace-pre-wrap wrap-anywhere text-muted-foreground">{replyTarget.plaintext}</p>
					</div>
					<Button
						type="button"
						variant="ghost"
						size="icon-xs"
						className="shrink-0"
						aria-label="Cancel reply"
						title="Cancel reply"
						disabled={isSending}
						onClick={onCancelReply}
					>
						<X className="size-3.5" aria-hidden="true" />
					</Button>
				</div>
			)}

			<div className="flex items-end gap-2">
				<textarea
					value={value}
					onChange={(event) => onValueChange(event.target.value)}
					onKeyDown={handleKeyDown}
					placeholder="Type your message..."
					aria-label="Message"
					rows={1}
					disabled={isSending}
					className="field-sizing-content max-h-32 min-h-10 w-full resize-none rounded-2xl border border-input bg-transparent px-4 py-2.5 text-sm transition-colors outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50"
				/>
				<Button
					className="size-10 shrink-0 rounded-full p-0"
					size="icon"
					type="submit"
					disabled={isSending || value.trim().length === 0}
					aria-label={isSending ? "Sending message" : "Send message"}
					title={isSending ? "Sending message" : "Send message"}
				>
					<SendHorizontal className="size-5" aria-hidden="true" />
				</Button>
			</div>

			{error && (
				<p role="alert" className="mt-2 text-xs text-destructive">{error}</p>
			)}
		</form>
	);
}
