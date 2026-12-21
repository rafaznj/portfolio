import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { LuCheck, LuCopy } from "react-icons/lu";
import { email, iconButton } from "../../constants";
import { BsMailbox, BsMailboxFlag } from "react-icons/bs";

export function CopyEmail() {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const id = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(id);
  }, [copied]);

  async function copy() {
    await navigator.clipboard.writeText(email);
    setCopied(true);
  }

  return (
    <div className="flex w-fit max-w-full min-w-0 items-center gap-1 sm:gap-2">
      {copied ? (
        <BsMailboxFlag aria-hidden="true" className="hidden size-5 shrink-0 sm:block" />
      ) : (
        <BsMailbox aria-hidden="true" className="hidden size-5 shrink-0 sm:block" />
      )}

      <span className="whitespace-nowrap text-[0.6875rem] sm:text-sm">{email}</span>
      <button
        type="button"
        onClick={copy}
        className={iconButton}
      >
        {copied ? (
          <LuCheck aria-hidden="true" className="size-5" />
        ) : (
          <LuCopy aria-hidden="true" className="size-5" />
        )}
      </button>
      <span
        role="status"
        className="sr-only"
      >
        {copied ? t("hero.contact.copyEmail") : ""}
      </span>
    </div>
  );
}
