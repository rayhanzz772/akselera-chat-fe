"use client";

import { useMemo, useState } from "react";
import { MessageSquare, Plus, Search } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PresenceDot } from "@/components/ui/presence";
import type { Room } from "@/types/chat";

type ConversationListProps = {
	rooms: Room[];
	selectedRoomId?: string;
	isHidden: boolean;
	onSelectRoom: (room: Room) => void;
	onCreateConversation: () => void;
};

export function ConversationList({
	rooms,
	selectedRoomId,
	isHidden,
	onSelectRoom,
	onCreateConversation,
}: ConversationListProps) {
	const [search, setSearch] = useState("");
	const filteredRooms = useMemo(
		() => rooms.filter((room) => room.name.toLowerCase().includes(search.toLowerCase())),
		[rooms, search],
	);

	return (
		<aside className={`min-h-0 w-full shrink-0 flex-col border-r md:flex md:max-w-sm md:w-[34%] ${isHidden ? "hidden" : "flex"}`}>
			<div className="flex h-14 shrink-0 items-center gap-2 border-b px-3">
				<search className="relative flex-1">
					<Search
						className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
						aria-hidden="true"
					/>
					<Input
						type="search"
						aria-label="Search conversations"
						placeholder="Search conversations"
						value={search}
						onChange={(event) => setSearch(event.target.value)}
						spellCheck={false}
						enterKeyHint="search"
						className="h-9 rounded-full pl-9"
					/>
				</search>
				<Button
					type="button"
					size="icon"
					className="size-9 shrink-0 rounded-full"
					onClick={onCreateConversation}
					aria-label="New conversation"
					title="New conversation"
				>
					<Plus className="size-4" aria-hidden="true" />
				</Button>
			</div>

			<div className="min-h-0 flex-1 overflow-y-auto p-2">
				<div className="flex flex-col gap-0.5">
					{filteredRooms.map((room) => {
						const isSelected = selectedRoomId === room.id;

						return (
							<button
								key={room.id}
								type="button"
								onClick={() => onSelectRoom(room)}
								aria-current={isSelected ? "true" : undefined}
								className={`flex w-full cursor-pointer items-center gap-3 rounded-lg px-2.5 py-2.5 text-left transition-colors hover:bg-accent ${isSelected ? "bg-accent" : ""}`}
							>
								<Avatar size="lg">
									<AvatarFallback className="text-sm font-semibold">{room.initials}</AvatarFallback>
									<PresenceDot userId={room.opponentId} />
								</Avatar>
								<span className="min-w-0 flex-1">
									<span className="flex items-baseline justify-between gap-2">
										<span className="truncate text-sm font-semibold">{room.name}</span>
										<span className="shrink-0 text-[11px] tabular-nums text-muted-foreground">{room.time}</span>
									</span>
									<span className="mt-0.5 flex items-center justify-between gap-2">
										<span className={`truncate text-xs ${room.unreadCount > 0 ? "font-medium text-foreground" : "text-muted-foreground"}`}>
											{room.preview}
										</span>
										{room.unreadCount > 0 && (
											<Badge className="h-5 min-w-5 justify-center rounded-full px-1.5 text-[10px]">
												{room.unreadCount}
											</Badge>
										)}
									</span>
								</span>
							</button>
						);
					})}
				</div>

				{filteredRooms.length === 0 && (
					<div className="flex flex-col items-center gap-3 px-6 py-16 text-center">
						<div className="flex size-10 items-center justify-center rounded-xl border bg-muted/50">
							<MessageSquare className="size-5 text-muted-foreground" aria-hidden="true" />
						</div>
						<div className="space-y-1">
							<p className="text-sm font-medium">{search ? "No matches" : "No conversations yet"}</p>
							<p className="text-xs text-muted-foreground">
								{search ? `Nothing matches “${search}”.` : "Use the + button to start one."}
							</p>
						</div>
					</div>
				)}
			</div>
		</aside>
	);
}
