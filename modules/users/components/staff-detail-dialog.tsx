"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  formatStaffDate,
  formatStaffDateTime,
} from "@/modules/users/staff.format";
import type { StaffListItem } from "@/modules/users/staff.types";
import { ROLE_LABELS } from "@/modules/users/staff.types";

export function StaffDetailDialog({
  staff,
  currentActorId,
  onClose,
}: {
  staff: StaffListItem;
  currentActorId: string;
  onClose: () => void;
}) {
  const isSelf = staff.id === currentActorId;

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
            Staff details
          </DialogTitle>
          <DialogDescription>
            Account record for {staff.name}.
          </DialogDescription>
        </DialogHeader>

        <dl className="border-t border-ink text-sm">
          <div className="flex items-baseline justify-between gap-4 border-b border-line py-3">
            <dt className="label-face text-muted">Name</dt>
            <dd className="flex items-center gap-2 text-right">
              {staff.name}
              {isSelf ? <Badge variant="secondary">You</Badge> : null}
            </dd>
          </div>
          <div className="flex items-baseline justify-between gap-4 border-b border-line py-3">
            <dt className="label-face text-muted">Email</dt>
            <dd className="break-all text-right">{staff.email}</dd>
          </div>
          <div className="flex items-baseline justify-between gap-4 border-b border-line py-3">
            <dt className="label-face text-muted">Role</dt>
            <dd className="text-right">{ROLE_LABELS[staff.role]}</dd>
          </div>
          <div className="flex items-baseline justify-between gap-4 border-b border-line py-3">
            <dt className="label-face text-muted">Status</dt>
            <dd className="text-right">
              {staff.isActive ? "Active" : "Inactive"}
            </dd>
          </div>
          <div className="flex items-baseline justify-between gap-4 border-b border-line py-3">
            <dt className="label-face text-muted">Created</dt>
            <dd className="text-right">{formatStaffDate(staff.createdAt)}</dd>
          </div>
          <div className="flex items-baseline justify-between gap-4 border-b border-line py-3">
            <dt className="label-face text-muted">Last updated</dt>
            <dd className="text-right">
              {formatStaffDateTime(staff.updatedAt)}
            </dd>
          </div>
        </dl>

        <div className="flex justify-end pt-1">
          <Button type="button" variant="outline" onClick={onClose}>
            Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
