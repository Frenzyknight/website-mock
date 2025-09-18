"use client"
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signIn } from "@/lib/auth-client";
import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import Image from "next/image"
import { toast } from "sonner";
const loginSchema = z.object({
  email: z.string().email({
    message: "Invalid email address",
  }),
  password: z.string().min(8, {
    message: "Password must be at least 8 characters long",
  }),
})

export default function SigninPage() {
  async function onSubmit(values: z.infer<typeof loginSchema>) {
    await signIn.email({
      email: values.email,
      password: values.password,
      fetchOptions: {
        onSuccess: () => {
          toast.success("Successfully logged in");
        },
        onError: (ctx) => {
          toast.error(ctx.error.message);
        },
      }
    });
  }

  const form = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  })
  return (
    <section className="flex h-screen font-sora">
      <div className="bg-curious-blue flex w-full items-center justify-center relative">
      <Image
          src="https://pub-89c71be2d1fb4e5988b265a5dcd75b02.r2.dev/login.webp"
          priority={true}
          alt="login"
          className="w-full h-full object-cover absolute z-0"
          width={2560}
          height={1706}
        />
        <div className="w-full bg-white/20 bg-clip-padding backdrop-filter backdrop-blur-xs text-white
py-16 px-20 max-w-lg rounded-lg z-10">
          <h2 className="text-4xl font-bold text-center mb-10">Admin <span className="text-curious-blue"> Login</span></h2>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="rounded-md flex flex-col gap-4">
              <FormField
                control={form.control}
                name="email"
                render={({field}) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl className="py-5 border-custom-black/40">
                      <Input
                        {...field}
                        type="johndoe@email.com"
                        placeholder="Email address"
                        className="placeholder:text-gray-500 font-light text-black bg-white"
                      />
                  </FormControl>
                </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="password"
                render={({field}) => (
                  <FormItem>
                    <FormLabel>Password</FormLabel>
                    <FormControl className="py-5 border-custom-black/40">
                      <Input
                        {...field}
                        type="password"
                        placeholder="Password"
                        className="placeholder:text-gray-500 text-black font-light bg-white"
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
              <Button className="bg-curious-blue hover:bg-gray-600 text-white mt-5 py-5" type="submit">Login</Button>
            </form>
          </Form>
        </div>
      </div>
    </section>
  )}