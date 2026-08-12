"use client";

import { Avatar } from "../User/Avatar";
import { AvatarSizes } from "@/components/ui/avatar";
import { useUser } from "@/hooks/useUser";

interface OwnAvatarProps {
	size?: AvatarSizes;
	useLink?: boolean;
}

export const OwnAvatar = ({ size = "lg", useLink = true }: OwnAvatarProps) => {
	const { data } = useUser();
	if (!data) return null;

	return (
		<Avatar
			href={useLink ? "/users/profile" : undefined}
			user={data}
			size={size}
		/>
	);
};
