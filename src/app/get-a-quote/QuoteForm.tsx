"use client";

import { useActionState } from "react";
import { submitQuote, type QuoteState } from "./actions";

const INITIAL: QuoteState = { status: "idle" };

const input =
  "mt-2 block w-full rounded-lg border border-rule bg-stone px-4 py-3 text-[0.9375rem] text-ink placeholder:text-muted/70 focus:border-sky focus:outline-none";
const label = "block text-sm font-medium";

export default function QuoteForm() {
  const [state, action, pending] = useActionState(submitQuote, INITIAL);
  const v = state.values ?? {};

  if (state.status === "sent") {
    return (
      <div role="status" className="card p-8">
        <p className="text-2xl font-semibold">Thanks, we have your request.</p>
        <p className="mt-3 text-muted">We will reply with a quote by email.</p>
      </div>
    );
  }

  return (
    <form action={action} className="grid gap-6 sm:grid-cols-2">
      <div>
        <label htmlFor="name" className={label}>Your name</label>
        <input id="name" name="name" required autoComplete="name" defaultValue={v.name} className={input} />
      </div>
      <div>
        <label htmlFor="business" className={label}>Business name</label>
        <input id="business" name="business" required autoComplete="organization" defaultValue={v.business} className={input} />
      </div>
      <div>
        <label htmlFor="email" className={label}>Email</label>
        <input id="email" name="email" type="email" required autoComplete="email" defaultValue={v.email} className={input} />
      </div>
      <div>
        <label htmlFor="phone" className={label}>
          Phone <span className="font-normal text-muted">(optional)</span>
        </label>
        <input id="phone" name="phone" type="tel" autoComplete="tel" defaultValue={v.phone} className={input} />
      </div>
      <div>
        <label htmlFor="trade" className={label}>Your trade</label>
        <input id="trade" name="trade" required placeholder="For example, plumber" defaultValue={v.trade} className={input} />
      </div>
      <div>
        <label htmlFor="town" className={label}>Town or area you cover</label>
        <input id="town" name="town" required placeholder="For example, Leeds" defaultValue={v.town} className={input} />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="website" className={label}>
          Website <span className="font-normal text-muted">(optional)</span>
        </label>
        <input id="website" name="website" type="url" inputMode="url" placeholder="https://" autoComplete="url" defaultValue={v.website} className={input} />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="message" className={label}>
          Anything else <span className="font-normal text-muted">(optional)</span>
        </label>
        <textarea id="message" name="message" rows={4} defaultValue={v.message} className={input} />
      </div>

      {/* Hidden from people; bots that fill it in are ignored. */}
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label htmlFor="company_url">Leave this empty</label>
        <input id="company_url" name="company_url" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-wrap items-center gap-5 sm:col-span-2">
        <button type="submit" disabled={pending} className="btn disabled:opacity-60">
          {pending ? "Sending…" : "Get a quote"}
        </button>
        {state.status === "error" && (
          <p role="alert" className="text-[0.9375rem] text-sky">
            {state.message}
          </p>
        )}
      </div>
    </form>
  );
}
