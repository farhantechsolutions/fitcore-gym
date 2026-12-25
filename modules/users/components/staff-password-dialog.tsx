"use client";

import { useState } from "react";
import { Loader2Icon } from "lucide-react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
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
import { resetStaffPasswordAction } from "@/modules/users/staff.actions";
import type { StaffListItem } from "@/modules/users/staff.types";
import type { ResetStaffPasswordFormValues } from "@/modules/users/staff.validation";
import { resetStaffPasswordFormSchema } from "@/modules/users/staff.validation";
import { StaffDialogError } from "./staff-dialog-error";

export function ResetStaffPasswordDialog({
  staff,
  onClose,
  onSuccess,
}: {
  staff: StaffListItem;
  onClose: () => void;
  onSuccess?: (message: string) => void;
}) {
  const [formError, setFormError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    setError,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ResetStaffPasswordFormValues>({
    resolver: zodResolver(resetStaffPasswordFormSchema),
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = handleSubmit(async (values) => {
    setFormError(null);

    const result = await resetStaffPasswordAction({
      staffId: staff.id,
      password: values.password,
    });

    if (!result.success) {
      const message = result.error.fieldErrors?.password?.[0];

      if (message) {
        setError("password", { type: "server", message });
      }

      setFormError(result.error.message);
      return;
    }

    reset();
    onSuccess?.(`Password reset for ${staff.name}.`);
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
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="display-face text-3xl leading-none">
            Reset password
          </DialogTitle>
          <DialogDescription>
            Set a new password for {staff.name} ({staff.email}). Share it with
            them directly.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={onSubmit} noValidate className="grid gap-5">
          <FieldGroup className="gap-4">
            <Field data-invalid={errors.password ? true : undefined}>
              <FieldLabel htmlFor="reset-staff-password">
                New password
              </FieldLabel>
              <Input
                id="reset-staff-password"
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
              <FieldLabel htmlFor="reset-staff-confirm-password">
                Confirm password
              </FieldLabel>
              <Input
                id="reset-staff-confirm-password"
                type="password"
                autoComplete="new-password"
                className="h-10"
                aria-invalid={errors.confirmPassword ? true : undefined}
                {...register("confirmPassword")}
              />
              <FieldError errors={[errors.confirmPassword]} />
            </Field>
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
                  Resetting…
                </>
              ) : (
                "Reset password"
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
