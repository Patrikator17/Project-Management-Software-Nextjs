"use client"

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {  updateProjectSchema } from "../schemas";
import { z } from "zod";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import React, { useRef } from "react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import Image from "next/image";
import { ArrowLeftIcon, ImageIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { Project } from "../types";
import { useConfirm } from "@/hooks/UseConfirm";
import { SelectSeparator } from "@/components/ui/select";
import { useUpdateProject } from "../api/use-update-project";
import { useDeleteProject } from "../api/use-delete-project";


interface UpdateProjectFormProps {
  onCancel?: () => void;
  initialValues: Project
}

export const UpdateProjectForm = ({ onCancel, initialValues }: UpdateProjectFormProps) => {
  const router = useRouter()
  const { mutate, isPending } = useUpdateProject();
  const { mutate : deleteProject, isPending : isDeletingProject} = useDeleteProject()

  const inputRef = useRef<HTMLInputElement>(null);


  const form = useForm<z.infer<typeof updateProjectSchema>>({
    resolver: zodResolver(updateProjectSchema),
    defaultValues: {
      ...initialValues,
      image: initialValues.imageUrl ?? ""
    },
  });

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      form.setValue("image", file);
    }
  };

  const [DeleteDialog, confirmDelete] = useConfirm(
    "Delete Project",
    "This action cannot be revoked",
    "destructive"
  
  )
  

  const onSubmit = (values: z.infer<typeof updateProjectSchema>) => {
    const finalValues = {
      ...values,
      image: values.image instanceof File ? values.image : "",
    };
    mutate({ 
        form: finalValues,
        param: { projectId: initialValues.$id}
    //  }, 
    //     {
    //     onSuccess : () => {
    //         form.reset()
    //         // todo
    //     }
    });
  };

    const handleDelete =  async() => {
    const ok = await confirmDelete()

    if(!ok) return

    deleteProject({
      param : { projectId: initialValues.$id},
    }, {
      onSuccess : () => {
        // router.push("/")
        window.location.href = `/workspaces/${initialValues.workspaceId}`
      }
    })
    
    }



  

   return (
    <div className="flex flex-col gap-y-4">
      <DeleteDialog />

      <Card className="w-full h-full border-none shadow-none">
        <CardHeader className="flex flex-row items-center gap-x-4 p-7 space-y-0">
          <Button size="sm" variant="secondary" onClick={onCancel ? onCancel : () => router.push(`/workspaces/${initialValues.workspaceId}/projects/${initialValues.$id}`)} >
              <ArrowLeftIcon className="size-4 mr-2"/>
              Back
          </Button>
          <CardTitle className="text-xl font-bold">{initialValues.name}</CardTitle>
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
                      <FormLabel>Project Name</FormLabel>
                      <FormControl>
                        <Input {...field} placeholder="Enter Project Name" />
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
                            {/* <Image
                              src={
                                field.value instanceof File
                                  ? URL.createObjectURL(field.value)
                                  : field.value
                              }
                              alt="logo"
                              fill
                              className="object-cover"
                            /> */}

                              <Image
                                  src={
                                      field.value instanceof File
                                      ? URL.createObjectURL(field.value)
                                      : `${process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT}/storage/buckets/${process.env.NEXT_PUBLIC_APPWRITE_IMAGESID_BUCKET}/files/${field.value}/view?project=${process.env.NEXT_PUBLIC_APPWRITE_PROJECT}&mode=admin`
                                  }
                                  sizes="40px"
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
                          <p className="text-sm">Project Icon</p>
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
                  Save Changes
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>


      <Card className="w-full h-full border-none shadow-none">
        <CardContent className="p-7">
          <div className="flex flex-col">
            <h3 className="font-bold">Danger Zone</h3>
            <p className="text-sm text-muted-foreground ">
              Deleteing a project is irreversible and will remove associated data
            </p>
            <div className="py-7">
              <SelectSeparator />
            </div>
            <Button variant="destructive" className="mt-6 w-fit ml-auto" size="sm" type="button" disabled={isPending || isDeletingProject} onClick={handleDelete}>
              Delete Project
            </Button>  
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
