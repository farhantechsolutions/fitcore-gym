"use client";

import { useState } from "react";
import { Loader2Icon } from "lucide-react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  createStaffAction,
  updateStaffAction,
} from "@/modules/users/staff.actions";
import type { StaffListItem } from "@/modules/users/staff.types";
import { ROLE_LABELS, STAFF_ROLES } from "@/modules/users/staff.types";
import type {
  CreateStaffFormValues,
  UpdateStaffFormValues,
} from "@/modules/users/staff.validation";
import {
  createStaffFormSchema,
  updateStaffFormSchema,
} from "@/modules/users/staff.validation";
import { StaffDialogError } from "./staff-dialog-error";

type StaffDialogSuccessProps = {
  onClose: () => void;
  onSuccess?: (message: string) => void;
};

export function CreateStaffDialog({
  onClose,
  onSuccess,
}: StaffDialogSuccessProps) {
  const [formError, setFormError] = useState<string | null>(null);
  const {
    register,
    control,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<CreateStaffFormValues>({
    resolver: zodResolver(createStaffFormSchema),
    defaultValues: {
      name: "",
      email: "",
      role: "RECEPTIONIST",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = handleSubmit(async (values) => {
    setFormError(null);

    const result = await createStaffAction({
      name: values.name,
      email: values.email,
      role: values.role,
      password: values.password,
    });

    if (!result.success) {
      const fieldErrors = result.error.fieldErrors ?? {};

      (["name", "email", "role", "password"] as const).forEach((field) => {
        const message = fieldErrors[field]?.[0];

        if (message) {
          setError(field, { type: "server", message });
        }
      });

      if (result.error.code === "CONFLICT") {
        setError("email", {
          type: "server",
          message: result.error.message,
        });
      }

      setFormError(result.error.message);
      return;
    }

    onSuccess?.("Staff account created.");
    onClose();
  });

  return (
    <Dialog
      open
      onOpenChange={(nextOpen) => {
        if (!nextOpen) {
          onClose();
        }
      }}
    >
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="display-face text-3xl leading-none">
            Add staff account
          </DialogTitle>
          <DialogDescription>
            Create a dashboard login and assign a fixed role. The account is
            active immediately.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={onSubmit} noValidate className="grid gap-5">
          <FieldGroup className="gap-4">
            <Field data-invalid={errors.name ? true : undefined}>
              <FieldLabel htmlFor="create-staff-name">Full name</FieldLabel>
              <Input
                id="create-staff-name"
                type="text"
                autoComplete="name"
                placeholder="Ayesha Khan"
                className="h-10"
                aria-invalid={errors.name ? true : undefined}
                {...register("name")}
              />
              <FieldError errors={[errors.name]} />
            </Field>

            <Field data-invalid={errors.email ? true : undefined}>
              <FieldLabel htmlFor="create-staff-email">Email</FieldLabel>
              <Input
                id="create-staff-email"
                type="email"
                inputMode="email"
                autoComplete="off"
                autoCapitalize="none"
                spellCheck={false}
                placeholder="staff@fitcore.example"
                className="h-10"
                aria-invalid={errors.email ? true : undefined}
                {...register("email")}
              />
              <FieldError errors={[errors.email]} />
            </Field>

            <Controller
              control={control}
              name="role"
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid ? true : undefined}>
                  <FieldLabel htmlFor="create-staff-role">Role</FieldLabel>
                  <Select
                    name={field.name}
                    value={field.value}
                    onValueChange={field.onChange}
                  >
                    <SelectTrigger
                      id="create-staff-role"
                      className="h-10 w-full"
                      aria-invalid={fieldState.invalid ? true : undefined}
                      onBlur={field.onBlur}
                    >
                      <SelectValue placeholder="Select a role" />
                    </SelectTrigger>
                    <SelectContent>
                      {STAFF_ROLES.map((role) => (
                        <SelectItem key={role} value={role}>
                          {ROLE_LABELS[role]}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FieldDescription>
                    Owners manage staff accounts. Managers can view the staff
                    directory.
                  </FieldDescription>
                  <FieldError errors={[fieldState.error]} />
                </Field>
              )}
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <Field data-invalid={errors.password ? true : undefined}>
                <FieldLabel htmlFor="create-staff-password">
                  Password
                </FieldLabel>
                <Input
                  id="create-staff-password"
                  type="password"
                  autoComplete="new-password"
                  className="h-10"
                  aria-invalid={errors.password ? true : undefined}
                  {...register("password")}
                />
                <FieldDescription>
                  At least 8 characters, at most 72 bytes.
                </FieldDescription>
                <FieldError errors={[errors.password]} />
              </Field>

              <Field data-invalid={errors.confirmPassword ? true : undefined}>
                <FieldLabel htmlFor="create-staff-confirm-password">
                  Confirm password
                </FieldLabel>
                <Input
                  id="create-staff-confirm-password"
                  type="password"
                  autoComplete="new-password"
                  className="h-10"
                  aria-invalid={
                    errors.confirmPassword ? true : undefined
                  }
                  {...register("confirmPassword")}
                />
                <FieldError errors={[errors.confirmPassword]} />
              </Field>
            </div>
          </FieldGroup>

          <StaffDialogError message={formError} />

          <div className="flex flex-col-reverse gap-2 border-t border-line pt-4 sm:flex-row sm:justify-end">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2Icon
                    aria-hidden="true"
                    className="size-4 animate-spin"
                  />
                  Creating account…
                </>
              ) : (
                "Create staff account"
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export function EditStaffDialog({
  staff,
  currentActorId,
  onClose,
  onSuccess,
}: StaffDialogSuccessProps & {
  staff: StaffListItem;
  currentActorId: string;
}) {
  const [formError, setFormError] = useState<string | null>(null);
  const {
    register,
    control,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<UpdateStaffFormValues>({
    resolver: zodResolver(updateStaffFormSchema),
    defaultValues: {
      name: staff.name,
      role: staff.role,
    },
  });

  const onSubmit = handleSubmit(async (values) => {
    setFormError(null);

    const result = await updateStaffAction({
      staffId: staff.id,
      name: values.name,
      role: values.role,
    });

    if (!result.success) {
      const fieldErrors = result.error.fieldErrors ?? {};

      (["name", "role"] as const).forEach((field) => {
        const message = fieldErrors[field]?.[0];

        if (message) {
          setError(field, { type: "server", message });
        }
      });

      setFormError(result.error.message);
      return;
    }

    onSuccess?.("Staff details updated.");
    onClose();
  });

  return (
    <Dialog
      open
      onOpenChange={(nextOpen) => {
        if (!nextOpen) {
          onClose();
        }
      }}
    >
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="display-face text-3xl leading-none">
            Edit staff details
          </DialogTitle>
          <DialogDescription>
            Update the name or fixed role for {staff.email}.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={onSubmit} noValidate className="grid gap-5">
          <FieldGroup className="gap-4">
            <Field>
              <FieldLabel htmlFor="edit-staff-email">Email</FieldLabel>
              <Input
                id="edit-staff-email"
                type="email"
                value={staff.email}
                readOnly
                className="h-10 bg-secondary/60"
              />
              <FieldDescription>
                The sign-in email cannot be changed here.
              </FieldDescription>
            </Field>

            <Field data-invalid={errors.name ? true : undefined}>
              <FieldLabel htmlFor="edit-staff-name">Full name</FieldLabel>
              <Input
                id="edit-staff-name"
                type="text"
                autoComplete="name"
                className="h-10"
                aria-invalid={errors.name ? true : undefined}
                {...register("name")}
              />
              <FieldError errors={[errors.name]} />
            </Field>

            <Controller
              control={control}
              name="role"
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid ? true : undefined}>
                  <FieldLabel htmlFor="edit-staff-role">Role</FieldLabel>
                  <Select
                    name={field.name}
                    value={field.value}
                    onValueChange={field.onChange}
                  >
                    <SelectTrigger
                      id="edit-staff-role"
                      className="h-10 w-full"
                      aria-invalid={fieldState.invalid ? true : undefined}
                      onBlur={field.onBlur}
                    >
                      <SelectValue placeholder="Select a role" />
                    </SelectTrigger>
                    <SelectContent>
                      {STAFF_ROLES.map((role) => (
                        <SelectItem key={role} value={role}>
                          {ROLE_LABELS[role]}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FieldDescription>
                    The last active owner cannot be demoted.
                  </FieldDescription>
                  <FieldError errors={[fieldState.error]} />
                </Field>
              )}
            />

            {staff.id === currentActorId ? (
              <p className="border-l-2 border-line pl-3 text-sm leading-6 text-muted">
                You are editing your own account.
              </p>
            ) : null}
          </FieldGroup>

          <StaffDialogError message={formError} />

          <div className="flex flex-col-reverse gap-2 border-t border-line pt-4 sm:flex-row sm:justify-end">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2Icon
                    aria-hidden="true"
                    className="size-4 animate-spin"
                  />
                  Saving…
                </>
              ) : (
                "Save changes"
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
