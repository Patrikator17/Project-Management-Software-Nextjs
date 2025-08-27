import Image from "next/image"
import { cn } from "@/lib/utils"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

interface ProjectAvatarProps {
  image?: string,
  name: string,
  className?: string,
  fallbackClassname?: string
}

export const ProjectAvatar = ({
  image,
  name,
  className
}: ProjectAvatarProps) => {
  const imageUrl = image
    ? `${process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT}/storage/buckets/${process.env.NEXT_PUBLIC_APPWRITE_IMAGESID_BUCKET}/files/${image}/view?project=${process.env.NEXT_PUBLIC_APPWRITE_PROJECT}&mode=admin`
    : null;

  if (!imageUrl) {
    return (
      <Avatar className={cn("size-6 rounded-md", className)}>
        <AvatarFallback className="text-white bg-blue-600 font-semibold text-sm uppercase rounded-md">
          {name[0]}
        </AvatarFallback>
      </Avatar>
    );
  }

  return (
    <div className={cn("size-6 relative rounded-md overflow-hidden", className)}>
      <Image
        src={imageUrl}
        alt={name}
        fill
        sizes="40px"
        className="object-cover"
      />
    </div>
  );
}
