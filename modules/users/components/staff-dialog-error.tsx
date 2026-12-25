export function StaffDialogError({ message }: { message?: string | null }) {
  if (!message) {
    return null;
  }

  return (
    <div
      role="alert"
      className="border-l-2 border-brick bg-brick/5 px-3 py-2 text-sm leading-6 text-brick"
    >
      {message}
    </div>
  );
}
