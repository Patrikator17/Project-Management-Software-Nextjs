import { Button } from "@/components/ui/button";
import { Task } from "../types";
import { PencilIcon, XIcon } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { useState } from "react";
import { useUpdateTask } from "../api/use-update-task";
import { Textarea } from "@/components/ui/textarea";


interface TaskDesriptionProps{
    task : Task
}

export const TaskDesription = ({
    task
} : TaskDesriptionProps) => {

    const [isEditing, setIsEditing] = useState(false)
    const [value, setValue] = useState(task.description)

    const { mutate, isPending } = useUpdateTask()

    const handleSave = () => {
        mutate({
            json : { description : value },
            param : { taskId : task.$id }
        },{
            onSuccess : () => {
                setIsEditing(false)
            }
        })
    }

    return(
        <div className="p-4 border rounded-lg">
            <div className=" flex items-center justify-between">
                <p className="text-lg font-semibold">Description</p>
                <Button onClick={() => setIsEditing((prev) => !prev)} size="sm" variant="secondary">
                    {isEditing ? (
                        <XIcon className="size-4 mr-2" />
                    ) : (
                        <PencilIcon className="size-4 mr-2" />  
                    )}
                    {isEditing ? "Cancel" : "Edit"}
                </Button>
            </div>
            <Separator />
            
            {isEditing ? (
                <div className="flex flex-col gap-y-4">
                    <Textarea 
                        placeholder="Add a description..."
                        value={value}
                        rows={4}
                        onChange={(e) => setValue(e.target.value)}
                        disabled={isPending}
                    />
                    <Button
                        size="sm"
                        className="w-fit ml-auto"
                        onClick={handleSave}
                        disabled={isPending}
                    >
                        {isPending ? "Saving" : "Save Changes"}
                    </Button>
                </div>
            ) : (
                <div className="">
                    {task.description || (
                        <span className="text-muted-foreground">
                            No Description
                        </span>
                    )}
                </div>
            )}
        </div>
    )
}