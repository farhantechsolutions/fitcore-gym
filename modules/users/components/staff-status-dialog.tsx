"use client";

import { useState } from "react";
import { Loader2Icon } from "lucide-react";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { setStaffActiveAction } from "@/modules/users/staff.actions";
import type { StaffListItem } from "@/modules/users/staff.types";
import { StaffDialogError } from "./staff-dialog-error";

export function StaffStatusDialog({
  staff,
  onClose,
  onSuccess,
}: {
  staff: StaffListItem;
  onClose: () => void;
  onSuccess?: (message: string) => void;
}) {
  const [error, setError] = useState<string | null>(null);
  const [isPending, setIsPending] = useState(false);
  const isDeactivating = staff.isActive;

  async function handleConfirm() {
    setError(null);
    setIsPending(true);

    const result = await setStaffActiveAction({
      staffId: staff.id,
      isActive: !staff.isActive,
    });

    setIsPending(false);

    if (!result.success) {
      setError(result.error.message);
      return;
    }

    onSuccess?.(
      isDeactivating
        ? `${staff.name} has been deactivated.`
        : `${staff.name} has been reactivated.`,
    );
    onClose();
  }

  return (
    <AlertDialog
      open
      onOpenChange={(nextOpen) => {
        if (!nextOpen && !isPending) {
          onClose();
        }
      }}
    >
      <AlertDialogContent className="sm:max-w-md">
        <AlertDialogHeader>
          <AlertDialogTitle className="display-face text-2xl leading-none">
            {isDeactivating
              ? "Deactivate staff account?"
              : "Reactivate staff account?"}
          </AlertDialogTitle>
          <AlertDialogDescription>
            {isDeactivating
              ? `${staff.name} will lose dashboard access on their next request and will not be able to sign in until the account is reactivated.`
              : `${staff.name} will be able to sign in and access the dashboard again.`}
          </AlertDialogDescription>
        </AlertDialogHeader>

        <StaffDialogError message={error} />

        <AlertDialogFooter>
          <AlertDialogCancel disabled={isPending}>Cancel</AlertDialogCancel>
          <Button
            type="button"
            variant={isDeactivating ? "destructive" : "default"}
            onClick={handleConfirm}
            disabled={isPending}
          >
            {isPending ? (
              <>
                <Loader2Icon
                  aria-hidden="true"
                  className="size-4 animate-spin"
                />
                Saving…
              </>
            ) : isDeactivating ? (
              "Deactivate account"
            ) : (
              "Reactivate account"
            )}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
