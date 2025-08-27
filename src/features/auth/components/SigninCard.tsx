"use client"

import { Button } from "@/components/ui/button"
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle
} from "@/components/ui/card"
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormMessage
} from "@/components/ui/form"
import { z } from "zod"
import { useForm } from "react-hook-form"
import { FcGoogle } from "react-icons/fc"
import { FaGithub } from "react-icons/fa"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { zodResolver } from "@hookform/resolvers/zod"
import { loginSchema } from "../schemas"
import { useLogin } from "../api/use-login"




// const formSchema = z.object({
//     email : z.string().email(),
//     password : z.string()
// })

export const SigninCard = () => {

    const { mutate, isPending } = useLogin()

    const form = useForm<z.infer<typeof loginSchema>>({
        resolver : zodResolver(loginSchema),
        defaultValues : {
            email : "",
            password : ""
        }
    })

    const onSubmit = (values : z.infer<typeof loginSchema>) => {
        // console.log(values);
        // mutate(values)
        mutate({ json : values })
    }

    return(
        <Card className="w-full h-full md:w-[487px] border-none shadow-none">
            <CardHeader className="flex items-center justify-center text-center p-7">
                <CardTitle className="text-2xl">
                    Welcome back!!!
                </CardTitle>
            </CardHeader>
            <div className="px-7 mb-2">
                <Separator />
            </div>
            <CardContent className="px-7">

            {/* Form Component */}
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">

                        {/* <FormField
                            name="email"
                            control={form.control}
                            render={( {field }) => {
                                console.log(field)
                                return(
                                    <FormItem>
                                        <FormControl>
                                            <Input
                                                {...field}
                                                // required
                                                type="email"
                                                // value={""}
                                                // onChange={() => {}}
                                                placeholder="Enter Email Address"
                                                // disabled={false} 
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )
                            }} 
                        /> */}

                        <FormField
                            name="email"
                            control={form.control}
                            render={( { field }) => (
                                <FormItem>
                                    <FormControl>
                                        <Input
                                            {...field}
                                            // required
                                            type="email"
                                            // value={""}
                                            // onChange={() => {}}
                                            placeholder="Enter Email Address"
                                            // disabled={false} 
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )} 
                        />

                        <FormField
                            name="password"
                            control={form.control}
                            render={( {field }) => (
                                <FormItem>
                                    <FormControl>
                                        <Input
                                            {...field}
                                            type="password"
                                            placeholder="Enter Password"
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )} 
                        />
                        
                        <Button  className="w-full" disabled={isPending} size="lg">
                            Login
                        </Button>
                    </form>
                </Form>

            </CardContent>
            <div className="px-7">
                <Separator />
            </div>
            <CardContent className="p-7 flex flex-col gap-y-4">
                <Button
                    variant="secondary"
                    size="lg"
                    className="w-full"
                    disabled={isPending}
                >
                    <FcGoogle className="mr-2 size-5" />
                    Login with Google
                </Button>
                <Button
                    variant="secondary"
                    size="lg"
                    className="w-full"
                    disabled={isPending}
                >
                    <FaGithub className="mr-2 size-5 " />
                    Login with Github
                </Button>
            </CardContent>
        </Card>
    )
}