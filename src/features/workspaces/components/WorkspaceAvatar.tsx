// import Image from "next/image"
// import { cn } from "@/lib/utils"
// import { Avatar, AvatarFallback } from "@/components/ui/avatar"

// interface WorkspaceAvatarProps{
//     image?: string,
//     name: string,
//     className?: string
// }

// export const WorkspaceAvatar = ({
//     image,
//     name,
//     className
// } : WorkspaceAvatarProps) => {

//     const imageUrl = image
//     ? `${process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT}/storage/buckets/${process.env.NEXT_PUBLIC_APPWRITE_IMAGESID_BUCKET}/files/${image}/view?project=${process.env.NEXT_PUBLIC_APPWRITE_PROJECT}&mode=admin`
//     : null;


//     if(image){
//         return(
//             <div className={cn("relative h-6 w-6 rounded-full overflow-hidden", className)}>
//                 <Image
//                 src={imageUrl}
//                 alt={name}
//                 fill
//                 className="object-cover"
//                 />
//             </div>
//         )
//     }

//     return(
//         <Avatar>
//             <AvatarFallback>
//                 {name[0]}
//             </AvatarFallback>
//         </Avatar>
//     )
// }



import Image from "next/image"
import { cn } from "@/lib/utils"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

interface WorkspaceAvatarProps {
  image?: string,
  name: string,
  className?: string
}

export const WorkspaceAvatar = ({
  image,
  name,
  className
}: WorkspaceAvatarProps) => {
  const imageUrl = image
    ? `${process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT}/storage/buckets/${process.env.NEXT_PUBLIC_APPWRITE_IMAGESID_BUCKET}/files/${image}/view?project=${process.env.NEXT_PUBLIC_APPWRITE_PROJECT}&mode=admin`
    : null;

  if (!imageUrl) {
    return (
      <Avatar className={cn("size-10 rounded-md", className)}>
        <AvatarFallback className="text-white bg-blue-600 font-semibold text-xl uppercase rounded-md">
          {name[0]}
        </AvatarFallback>
      </Avatar>
    );
  }

  return (
    <div className={cn("size-10 relative rounded-md overflow-hidden", className)}>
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
