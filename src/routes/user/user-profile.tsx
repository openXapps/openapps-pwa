import { useState } from 'react'
import { useLoaderData, useNavigate } from 'react-router'
import { Controller, useForm } from "react-hook-form"
import * as z from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import type { TUserInfoType } from "@/types/firestore-types"

import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle
} from "@/components/ui/card"
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel
} from "@/components/ui/field"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput
} from "@/components/ui/input-group"

import useAuth from '@/hooks/useAuth'
import ReCaptcha from '@/components/ReCaptcha'
import PasswordNote from '@/components/PasswordNote'

// https://picsum.photos/

const formSchema = z.object({
  knownAs: z.string().min(2, "Not a valid name").max(20, "Name is too long"),
  username: z
    .string()
    .regex(/^\S+@\S+\.\S+$/, "Username must be a valid email address"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters long")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
    .regex(/[a-z]/, "Password must contain at least one lowercase letter")
    .regex(/[0-9]/, "Password must contain at least one number")
    .regex(/[^A-Za-z0-9]/, "Password must contain at least one special character")
    .optional().or(z.literal(""))
})

export default function UserProfile() {
  const rrNavigate = useNavigate()
  const { setInfo, setEmail, setPassword } = useAuth()
  const [isBusy, setIsBusy] = useState(false)
  const [isBot, setIsBot] = useState(true)
  // const currentValues: TUserInfoType = useLoaderData<TUserInfoType>()
  const currentValues: TUserInfoType = []
  const [showPassword, setShowPassword] = useState(false)
  const profileForm = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      knownAs: currentValues.displayName || "",
      username: currentValues.email || "",
      password: "",
    },
  })

  async function handleUpdateProfile(data: z.infer<typeof formSchema>) {
    setIsBusy(true)

    if (
      currentValues.displayName !== data.knownAs ||
      currentValues.email !== data.username
    ) {
      try {
        await setInfo({
          displayName: data.knownAs,
          email: data.username,
          photoURL: ""
        })
      } catch (error) {
        return null
      }
    }

    if (
      currentValues.email !== data.username &&
      currentValues.displayName === data.knownAs
    ) {
      try {
        await setEmail(data.username)
      } catch (error) {
        console.log(error)
      }
    }

    if (data.password !== null) {
      try {
        await setPassword(data.password || "")
      } catch (error) {
        console.log(error)
      }
    }

    setIsBusy(false)
    rrNavigate(-1)
  }

  return (
    <div className="max-w-md mx-auto">
      <Card className="gap-3 sm:gap-5">
        <CardHeader>
          <CardTitle>Update your user details</CardTitle>
          <CardDescription>
            Your details can be updated and saved.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form id="form-profile" onSubmit={profileForm.handleSubmit(handleUpdateProfile)}>
            <FieldGroup className="gap-3 sm:gap-5">
              <Controller
                name="knownAs"
                control={profileForm.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="form-profile-knownas">Name</FieldLabel>
                    <Input
                      {...field}
                      type="text"
                      id="form-profile-knownas"
                      aria-invalid={fieldState.invalid}
                      placeholder="First name, nickname or known as"
                    />
                    {fieldState.invalid && (<FieldError errors={[fieldState.error]} />)}
                  </Field>
                )}
              />
              <Controller
                name="username"
                control={profileForm.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="form-profile-username">Email Address</FieldLabel>
                    <Input
                      {...field}
                      type="email"
                      id="form-profile-username"
                      aria-invalid={fieldState.invalid}
                      placeholder="name@domain.com"
                    // autoComplete="off"
                    />
                    {fieldState.invalid && (<FieldError errors={[fieldState.error]} />)}
                  </Field>
                )}
              />
              <Controller
                name="password"
                control={profileForm.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="form-profile-password">Password</FieldLabel>
                    <InputGroup>
                      <InputGroupInput
                        {...field}
                        type={showPassword ? "text" : "password"}
                        id="form-profile-password"
                        aria-invalid={fieldState.invalid}
                        placeholder="leave blank if unchanged"
                      // autoComplete="off"
                      />
                      <InputGroupAddon align="inline-end">
                        <InputGroupButton variant="secondary" onClick={() => setShowPassword(!showPassword)}>{showPassword ? "hide" : "show"}</InputGroupButton>
                      </InputGroupAddon>
                    </InputGroup>
                    {fieldState.invalid && (<FieldError errors={[fieldState.error]} />)}
                  </Field>
                )}
              />
            </FieldGroup>
          </form>
          <PasswordNote />
          {isBot && <ReCaptcha className="mt-2" setIsBot={setIsBot} />}
        </CardContent>
        <CardFooter className="">
          <Field orientation="horizontal">
            <Button type="submit" className="grow" disabled={isBusy || isBot} form="form-profile">Submit</Button>
            <Button type="button" variant="outline" disabled={isBusy} onClick={() => rrNavigate(-1)}>Back</Button>
          </Field>
        </CardFooter>
      </Card>
    </div>
  )
}
