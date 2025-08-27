// "use client"

// import { zodResolver } from "@hookform/resolvers/zod";
// import { useForm } from "react-hook-form";
// import { createWorkspaceSchema } from "../schemas";
// import { z } from "zod";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
// import { Separator } from "@/components/ui/separator";
// import { Input } from "@/components/ui/input";
// import { Button } from "@/components/ui/button";
// import { useCreateWorkspace } from "../api/use-create-workspace";

// interface CreateWorkspaceFormProps{
//     onCancel ?: () => void;

// }

// export const CreateWorkspaceForm = ( { onCancel } : CreateWorkspaceFormProps) => {

//     const { mutate, isPending } = useCreateWorkspace()
 
//     const form = useForm<z.infer<typeof createWorkspaceSchema>>({
//         resolver : zodResolver(createWorkspaceSchema),
//         defaultValues : {
//             name : ""
//         }

//     })

//     const onSubmit = (values : z.infer<typeof createWorkspaceSchema>) => {
//         // console.log({values});
//         mutate({json : values})
//     }

//     return(
//         <Card className="w-full h-full border-none shadow-none">
//             <CardHeader className="flex p-7">
//                 <CardTitle className="text-xl font-bold ">
//                     Create a new workspace
//                 </CardTitle>
//             </CardHeader>

//             <div className="px-7">
//                 <Separator />
//             </div>

//             <CardContent className="p-7">
//                 <Form {...form}>
//                     <form onSubmit={form.handleSubmit(onSubmit)}>
//                         <div className="flex flex-col gap-y-4">
//                             <FormField
//                                 control={form.control}
//                                 name="name"
//                                 render={({field}) => (
//                                     <FormItem>
//                                         <FormLabel>
//                                             Workspace Name
//                                         </FormLabel>
//                                         <FormControl>
//                                             <Input {...field} placeholder="Enter Workspace Name"/>
//                                         </FormControl>
//                                         <FormMessage />
//                                     </FormItem>
//                                 )} 
//                             />    
//                         </div>
//                         <div className="py-7">
//                             <Separator />
//                         </div>

//                         <div className="flex items-center justify-between">
//                             <Button type="button" size="lg" variant="secondary" onClick={onCancel} disabled={isPending}>
//                                 Cancel
//                             </Button>
//                             <Button size="lg" variant="primary" disabled={isPending} >
//                                 Create Workspace
//                             </Button>

//                         </div>
//                     </form>
//                 </Form>
//             </CardContent>
//         </Card>
//     )
// }


// "use client"

// import { zodResolver } from "@hookform/resolvers/zod";
// import { useForm } from "react-hook-form";
// import { createWorkspaceSchema } from "../schemas";
// import { z } from "zod";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
// import { Separator } from "@/components/ui/separator";
// import { Input } from "@/components/ui/input";
// import { Button } from "@/components/ui/button";
// import { useCreateWorkspace } from "../api/use-create-workspace";
// import React, { useRef } from "react";
// import { Avatar, AvatarFallback } from "@/components/ui/avatar";
// import Image from "next/image";
// import { ImageIcon } from "lucide-react";

// interface CreateWorkspaceFormProps{
//     onCancel ?: () => void;

// }

// export const CreateWorkspaceForm = ( { onCancel } : CreateWorkspaceFormProps) => {

//     const { mutate, isPending } = useCreateWorkspace()

//     const inputRef = useRef<HTMLInputElement>(null)
 
//     const form = useForm<z.infer<typeof createWorkspaceSchema>>({
//         resolver : zodResolver(createWorkspaceSchema),
//         defaultValues : {
//             name : ""
//         }

//     })

//     const handleImageChange = (e : React.ChangeEvent<HTMLInputElement>) => {
//         const file = e.target.files?.[0]
//         if(file){
//             form.setValue("image", file)
//         }
//     }

//     const onSubmit = (values : z.infer<typeof createWorkspaceSchema>) => {
//         // console.log({values});
//         const finalValues = {
//             ...values,
//             image : values.image instanceof File ? values.image : ""
//         }
//         mutate({form : finalValues})
//     }

//     return(
//         <Card className="w-full h-full border-none shadow-none">
//             <CardHeader className="flex p-7">
//                 <CardTitle className="text-xl font-bold ">
//                     Create a new workspace
//                 </CardTitle>
//             </CardHeader>

//             <div className="px-7">
//                 <Separator />
//             </div>

//             <CardContent className="p-7">
//                 <Form {...form}>
//                     <form onSubmit={form.handleSubmit(onSubmit)}>
//                         <div className="flex flex-col gap-y-4">
//                             <FormField
//                                 control={form.control}
//                                 name="name"
//                                 render={({field}) => (
//                                     <FormItem>
//                                         <FormLabel>
//                                             Workspace Name
//                                         </FormLabel>
//                                         <FormControl>
//                                             <Input {...field} placeholder="Enter Workspace Name"/>
//                                         </FormControl>
//                                         <FormMessage />
//                                     </FormItem>
//                                 )} 
//                             />    
//                         </div>

//                         <FormField
//                             control={form.control}
//                             name="image"
//                             render={({field}) => (
//                                 <div className="flex flex-col gap-y-2">
//                                     <div className="flex items-center gap-x-5">
//                                         {field.value ? (
//                                             <div className="size-[72px] relative rounded-md overflow-hidden">
//                                                 <Image src={
//                                                     field.value instanceof File
//                                                         ? URL.createObjectURL(field.value)
//                                                         : field.value
//                                                     }
//                                                     alt="logo"
//                                                     fill
//                                                     className="object-cover"
//                                                 />
//                                             </div>
//                                         ) : (
//                                             <Avatar className="size-[72px]">
//                                                 <AvatarFallback>
//                                                     <ImageIcon className="size-[36px] text-neutral-400"/>
//                                                 </AvatarFallback>
//                                             </Avatar>
//                                         )}

//                                         <div className="flex flex-col">
//                                             <p className="text-sm">Workspace Icon</p>
//                                             <p className="text-sm text-muted-foreground">JPEG PNG SVG JPG max 1MB</p>
//                                             <input
//                                                 className="hidden"
//                                                 accept=".jpg, .png, .svg, .jpeg"
//                                                 ref={inputRef}
//                                                 disabled={isPending}
//                                                 onChange={handleImageChange} 
//                                                 type="file"
//                                             />
//                                             <Button 
//                                                 className="w-fit mt-2" 
//                                                 onClick={() => inputRef.current?.click()} 
//                                                 disabled={isPending} 
//                                                 type="button" 
//                                                 variant="teritary" 
//                                                 size="xs" 
//                                             >
//                                                 Upload Image
//                                             </Button>
//                                         </div>
//                                     </div>
//                                 </div>
//                             )} 
//                         />

//                         <div className="py-7">
//                             <Separator />
//                         </div>

//                         <div className="flex items-center justify-between">
//                             <Button type="button" size="lg" variant="secondary" onClick={onCancel} disabled={isPending}>
//                                 Cancel
//                             </Button>
//                             <Button size="lg" variant="primary" disabled={isPending} >
//                                 Create Workspace
//                             </Button>

//                         </div>
//                     </form>
//                 </Form>
//             </CardContent>
//         </Card>
//     )
// }


"use client"

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { createWorkspaceSchema } from "../schemas";
import { z } from "zod";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useCreateWorkspace } from "../api/use-create-workspace";
import React, { useRef } from "react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import Image from "next/image";
import { ImageIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

// import { zodResolver } from "@hookform/resolvers/zod";
// import { useForm } from "react-hook-form";
// import { createWorkspaceSchema } from "../schemas";
// import { z } from "zod";
// import {
//   Card, CardContent, CardHeader, CardTitle,
//   Separator, Input, Button
// } from "@/components/ui";
// import {
//   Form, FormControl, FormField, FormItem, FormLabel, FormMessage
// } from "@/components/ui/form";
// import { useCreateWorkspace } from "../api/use-create-workspace";
// import React, { useRef } from "react";
// import { Avatar, AvatarFallback } from "@/components/ui/avatar";
// import Image from "next/image";
// import { ImageIcon } from "lucide-react";

interface CreateWorkspaceFormProps {
  onCancel?: () => void;
}

export const CreateWorkspaceForm = ({ onCancel }: CreateWorkspaceFormProps) => {
  const { mutate, isPending } = useCreateWorkspace();
  const inputRef = useRef<HTMLInputElement>(null);

  const router = useRouter()

  const form = useForm<z.infer<typeof createWorkspaceSchema>>({
    resolver: zodResolver(createWorkspaceSchema),
    defaultValues: {
      name: "",
    },
  });

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      form.setValue("image", file);
    }
  };

  const onSubmit = (values: z.infer<typeof createWorkspaceSchema>) => {
    const finalValues = {
      ...values,
      image: values.image instanceof File ? values.image : "",
    };
    mutate({ form: finalValues }, {
        onSuccess : ({ data }) => {
            form.reset()
            // todo
            router.push(`/workspaces/${data.$id}`)
        }
    });
  };

  return (
    <Card className="w-full h-full border-none shadow-none">
      <CardHeader className="flex p-7">
        <CardTitle className="text-xl font-bold">Create a new workspace</CardTitle>
      </CardHeader>

      <div className="px-7">
        <Separator />
      </div>

      <CardContent className="p-7">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <div className="flex flex-col gap-y-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Workspace Name</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="Enter Workspace Name" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            
            <div className="mt-4">

              <FormField
                control={form.control}
                name="image"
                render={({ field }) => (
                  <div className="flex flex-col gap-y-2">
                    <div className="flex items-center gap-x-5">
                      {field.value ? (
                        <div className="size-[72px] relative rounded-md overflow-hidden">
                          <Image
                            src={
                              field.value instanceof File
                                ? URL.createObjectURL(field.value)
                                : field.value
                            }
                            alt="logo"
                            fill
                            className="object-cover"
                          />
                        </div>
                      ) : (
                        <Avatar className="size-[72px]">
                          <AvatarFallback>
                            <ImageIcon className="size-[36px] text-neutral-400" />
                          </AvatarFallback>
                        </Avatar>
                      )}

                      <div className="flex flex-col">
                        <p className="text-sm">Workspace Icon</p>
                        <p className="text-sm text-muted-foreground">
                          JPEG PNG SVG JPG max 1MB
                        </p>
                        <input
                          className="hidden"
                          accept=".jpg, .png, .svg, .jpeg"
                          ref={inputRef}
                          disabled={isPending}
                          onChange={handleImageChange}
                          type="file"
                        />

                        {field.value ? (
                          <Button
                            className="w-fit mt-2"
                            onClick={() => {
                              field.onChange(null)
                              if(inputRef.current){
                                inputRef.current.value=""
                              }
                            }}
                            disabled={isPending}
                            type="button"
                            variant="destructive"
                            size="xs"
                          >
                            Remove Image
                          </Button>
                        ) : (
                          <Button
                            className="w-fit mt-2"
                            onClick={() => inputRef.current?.click()}
                            disabled={isPending}
                            type="button"
                            variant="teritary"
                            size="xs"
                          >
                            Upload Image
                          </Button>
                        )}
                        
                      </div>
                    </div>
                  </div>
                )}
              />
            </div>

            <div className="py-7">
              <Separator />
            </div>

            <div className="flex items-center justify-between">
              <Button
                type="button"
                size="lg"
                variant="secondary"
                onClick={onCancel}
                disabled={isPending}
                className={cn(!onCancel && "invisible")}
              >
                Cancel
              </Button>
              <Button size="lg" variant="primary" disabled={isPending}>
                Create Workspace
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
};
