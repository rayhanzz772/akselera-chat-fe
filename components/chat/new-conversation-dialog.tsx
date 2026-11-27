"use client";

import { useEffect, useMemo, useState, type SubmitEvent } from "react";
import { Check, Search } from "lucide-react";
import { createConversation, getConversations } from "@/lib/api/conversations";
import { getUsers } from "@/lib/api/users";
import { mapConversation, uniqueById } from "@/lib/chat/rooms";
import { initialsFrom } from "@/lib/format/name";
import { seedPresence } from "@/lib/presence/store";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PresenceDot } from "@/components/ui/presence";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "@/components/ui/toast";
import type { Room, UserSummary } from "@/types/chat";

type NewConversationDialogProps = {
	open: boolean;
	onOpenChange: (open: boolean) => void;
	onCreated: (result: { rooms: Room[]; room: Room }) => void;
	onRequestPresence: (userIds: string[]) => void;
};

type NewConversationFormProps = Omit<NewConversationDialogProps, "open">;

function NewConversationForm({ onOpenChange, onCreated, onRequestPresence }: NewConversationFormProps) {
	const [userSearch, setUserSearch] = useState("");
	const [debouncedUserSearch, setDebouncedUserSearch] = useState("");
	const [users, setUsers] = useState<UserSummary[]>([]);
	const [selectedUser, setSelectedUser] = useState<UserSummary | null>(null);
	const [isLoadingUsers, setIsLoadingUsers] = useState(true);
	const [error, setError] = useState("");
	const [isCreating, setIsCreating] = useState(false);

	useEffect(() => {
		const timeout = window.setTimeout(() => setDebouncedUserSearch(userSearch), 300);

		return () => window.clearTimeout(timeout);
	}, [userSearch]);

	useEffect(() => {
		let isCurrent = true;

		void (async () => {
			try {
				const fetchedUsers = (await getUsers()).data;
				if (!isCurrent) return;

				setUsers(fetchedUsers);
				seedPresence(fetchedUsers);
				onRequestPresence(fetchedUsers.map((user) => String(user.id)));
			} catch (usersError) {
				if (isCurrent) {
					setError(usersError instanceof Error ? usersError.message : "Users could not be loaded.");
				}
			} finally {
				if (isCurrent) setIsLoadingUsers(false);
			}
		})();

		return () => {
			isCurrent = false;
		};
	}, [onRequestPresence]);

	const filteredUsers = useMemo(() => {
		const query = debouncedUserSearch.trim().toLowerCase();
		if (!query) return [];
		return users.filter((user) => user.email.toLowerCase().includes(query) || user.name.toLowerCase().includes(query));
	}, [debouncedUserSearch, users]);

	async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
		event.preventDefault();
		if (!selectedUser) {
			setError("Select a user first.");
			toast.add({ title: "Select a user", description: "Choose a user before starting a conversation.", type: "error" });
			return;
		}

		setError("");
		setIsCreating(true);

		try {
			await createConversation(selectedUser.email);
			const refreshedConversations = await getConversations();
			const rooms = uniqueById(refreshedConversations.data.map(mapConversation));
			const room = rooms.find((candidate) => candidate.opponentId === selectedUser.id);

			if (!room) {
				throw new Error("Conversation created, but it was not returned by the conversations list.");
			}

			onCreated({ rooms, room });
			toast.add({ title: "Conversation started", description: `You can now chat with ${selectedUser.name}.`, type: "success" });
		} catch (creationError) {
			const description = creationError instanceof Error ? creationError.message : "Conversation could not be created.";
			setError(description);
			toast.add({ title: "Could not start conversation", description, type: "error" });
		} finally {
			setIsCreating(false);
		}
	}

	return (
		<DialogContent className="sm:max-w-md">
			<DialogHeader>
				<DialogTitle>Start a new conversation</DialogTitle>
				<DialogDescription>Search by name or email to find the person you want to message.</DialogDescription>
			</DialogHeader>

			<form className="space-y-4" onSubmit={handleSubmit}>
				<div className="space-y-2">
					<Label htmlFor="user-search">Person</Label>
					<div className="relative">
						<Search
							className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
							aria-hidden="true"
						/>
						<Input
							id="user-search"
							value={userSearch}
							onChange={(event) => {
								setUserSearch(event.target.value);
								setSelectedUser(null);
							}}
							placeholder="johndoe@gmail.com"
							className="pl-9"
							autoFocus
						/>
					</div>
				</div>

				{isLoadingUsers && (
					<div className="space-y-1">
						{Array.from({ length: 3 }).map((_, index) => (
							<div key={index} className="flex items-center gap-3 p-2">
								<Skeleton className="size-8 shrink-0 rounded-full" />
								<div className="flex-1 space-y-1.5">
									<Skeleton className="h-3 w-1/3" />
									<Skeleton className="h-3 w-1/2" />
								</div>
							</div>
						))}
					</div>
				)}

				{!isLoadingUsers && filteredUsers.length > 0 && (
					<div className="max-h-56 overflow-y-auto rounded-lg border p-1">
						{filteredUsers.map((user) => {
							const isSelected = selectedUser?.id === user.id;

							return (
								<button
									key={user.id}
									type="button"
									onClick={() => {
										setSelectedUser(user);
										setUserSearch(user.email);
									}}
									aria-current={isSelected ? "true" : undefined}
									className={`flex w-full items-center gap-3 rounded-md px-2 py-2 text-left transition-colors hover:bg-accent ${isSelected ? "bg-accent" : ""}`}
								>
									<Avatar>
										<AvatarFallback className="text-[11px] font-semibold">
											{initialsFrom(user.name)}
										</AvatarFallback>
										<PresenceDot userId={user.id} className="size-2.5" />
									</Avatar>
									<span className="min-w-0 flex-1">
										<span className="block truncate text-sm font-medium">{user.name}</span>
										<span className="block truncate text-xs text-muted-foreground">{user.email}</span>
									</span>
									{isSelected && <Check className="size-4 shrink-0" aria-hidden="true" />}
								</button>
							);
						})}
					</div>
				)}

				{!isLoadingUsers && userSearch.trim() && filteredUsers.length === 0 && (
					<p className="py-2 text-sm text-muted-foreground">No users found.</p>
				)}

				{error && (
					<p role="alert" className="rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">
						{error}
					</p>
				)}

				<DialogFooter>
					<Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
						Cancel
					</Button>
					<Button type="submit" disabled={isCreating || !selectedUser}>
						{isCreating ? "Creating..." : "Create conversation"}
					</Button>
				</DialogFooter>
			</form>
		</DialogContent>
	);
}

export function NewConversationDialog({ open, onOpenChange, onCreated, onRequestPresence }: NewConversationDialogProps) {
	return (
		<Dialog open={open} onOpenChange={onOpenChange}>
			<NewConversationForm
				onOpenChange={onOpenChange}
				onCreated={onCreated}
				onRequestPresence={onRequestPresence}
			/>
		</Dialog>
	);
}
