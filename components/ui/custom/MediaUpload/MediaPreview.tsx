import Image from "next/image";
import { Button } from "../../button";
import { TrashIcon } from "lucide-react";
import { useObjectUrl } from "@/hooks/useObjectUrl";

interface MediaPreviewProps {
	index: number;
	file: File;
	onPhotoRemove: (file: File) => void;
}

export const MediaPreview = ({
	index,
	file,
	onPhotoRemove,
}: MediaPreviewProps) => {
	const url = useObjectUrl(file);

	if (!url) return null;

	return (
		<div className="relative">
			<Image
				src={url}
				alt={`Preview ${index}`}
				width={252}
				height={252}
				sizes="(max-width: 768px) 100vw, 33vw"
				draggable={false}
				className="object-cover h-full rounded-md max-h-63"
			/>
			<Button
				size="icon-lg"
				className="absolute top-2 right-2 rounded-full"
				onClick={() => onPhotoRemove(file)}
			>
				<TrashIcon />
			</Button>
		</div>
	);
};
