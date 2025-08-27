import React, { useCallback, useEffect, useState } from "react";

import { Task, TaskStatus } from "../types";

import {
    DragDropContext,
    Droppable,
    Draggable,
    type DropResult
} from "@hello-pangea/dnd"
import { KanbanColumnHeader } from "./KanbanColumnHeader";
import { KanbanCard } from "./KanbanCard";

const boards : TaskStatus[] = [
    TaskStatus.BACKLOG,
    TaskStatus.TODO,
    TaskStatus.IN_PROGRESS,
    TaskStatus.IN_REVIEW,
    TaskStatus.DONE
]

type TaskState = {
    [key in TaskStatus] : Task[]
}

interface DatakanbanProps{
    data : Task[]
    onChange : (tasks: { $id : string; status : TaskStatus; position : number }[]) => void
}

export const Datakanban = ({
    data,
    onChange
}: DatakanbanProps) => {

    const[tasks, setTasks] = useState<TaskState>(() => {
        const initialTasks : TaskState = {
            [TaskStatus.BACKLOG] : [],
            [TaskStatus.TODO] : [],
            [TaskStatus.IN_PROGRESS] : [],
            [TaskStatus.IN_REVIEW] : [],
            [TaskStatus.DONE] : [],
        }

        data.forEach((task) => {
            initialTasks[task.status].push(task)
        })

        Object.keys(initialTasks).forEach((status) => {
            initialTasks[status as TaskStatus].sort((a, b) => a.position - b.position)
        })

        return initialTasks
    })

    useEffect(() => {
        const newTasks : TaskState = {
            [TaskStatus.BACKLOG] : [],
            [TaskStatus.TODO] : [],
            [TaskStatus.IN_PROGRESS] : [],
            [TaskStatus.IN_REVIEW] : [],
            [TaskStatus.DONE] : [],
        }

        data.forEach((task) => {
            newTasks[task.status].push(task)
        })

        Object.keys(newTasks).forEach((status) => {
            newTasks[status as TaskStatus].sort((a, b) => a.position - b.position)
        })

        setTasks(newTasks)

    }, [data])

    const onDragEnd = useCallback((result: DropResult) => {
        if(!result.destination) return 

        const { source, destination } = result
        const sourceStatus = source.droppableId as TaskStatus
        const destStatus = destination.droppableId as TaskStatus

        let updatesPayload : { $id : string, status : TaskStatus, position : number }[] = []

        setTasks((prevTasks) => {
            const newTasks = {...prevTasks}

            //Safely remove task from the source column
            const sourceColumn = [...newTasks[sourceStatus]]
            const [movedTask] = sourceColumn.splice(source.index, 1)

            //if there is no moved task ... shouldnt happen return prevTask
            if(!movedTask){
                console.error("No task found at the source index")
                return prevTasks
            }

            // create an new task with poteintially updated status
            const updatedMovedTask = sourceStatus !== destStatus
                ? {...movedTask, status : destStatus}
                : movedTask

            // update the source column
            newTasks[sourceStatus] = sourceColumn

            // add task to destination column
            const destColumn = [...newTasks[destStatus]]
            destColumn.splice(destination.index, 0, updatedMovedTask)
            newTasks[destStatus] = destColumn

            // Prepare minimal update payloads
            updatesPayload = []
            
            // always update the moved task
            updatesPayload.push({
                $id : updatedMovedTask.$id,
                status : destStatus,
                position : Math.min((destination.index + 1) * 1000, 1_000_000)
            })

            // update positions for affected tasks in the destination column
            newTasks[destStatus].forEach((task,index) => {
                if(task && task.$id !== updatedMovedTask.$id){
                    const newPosition = Math.min((index + 1) * 1000, 1_000_000)
                    if(task.position !== newPosition){
                        updatesPayload.push({
                            $id : task.$id,
                            status : destStatus,
                            position : newPosition
                        })
                    }
                }
            })

            // If the tasks moved between columns, update position in the source column
            if(sourceStatus !== destStatus){
                newTasks[sourceStatus].forEach((task,index) => {
                    if(task){
                        const newPosition = Math.min((index + 1) * 1000, 1_000_000)
                        if(task.position !== newPosition){
                            updatesPayload.push({
                                $id : task.$id,
                                status : sourceStatus,
                                position : newPosition
                            })
                        }
                    }
                })
            }

            return newTasks

        })

        onChange(updatesPayload)
    }, [onChange])

    return(
        <DragDropContext onDragEnd={onDragEnd}>
            <div className="flex overflow-x-auto">
                {boards.map((board) => {
                    return(
                        <div key={board} className="flex-1 mx-2 bg-muted p-1.5 rounded-md min-w-[200px]" >
                            <KanbanColumnHeader board={board} taskCount={tasks[board].length} />
                            <Droppable droppableId={board}>
                                {(provided) =>(
                                    <div 
                                        {...provided.droppableProps}
                                        ref={provided.innerRef}
                                        className="nim-h-[200px] py-1.5"
                                    >
                                        {tasks[board].map((task,index) => (
                                            <Draggable key={task.$id} draggableId={task.$id} index={index} >
                                                {(provided) =>
                                                    <div
                                                        {...provided.draggableProps}
                                                        {...provided.dragHandleProps}
                                                        ref={provided.innerRef}
                                                    >
                                                        <KanbanCard task={task} />
                                                    </div> 
                                                }
                                            </Draggable>
                                        ))}

                                        {provided.placeholder}

                                    </div>
                                )}
                            </Droppable>
                        </div>
                    )
                })}
            </div>
        </DragDropContext>
    )
}