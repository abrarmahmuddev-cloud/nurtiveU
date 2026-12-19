import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Mail,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

type Mode = "request" | "live" | "embed";
export const BOOKING_MODE: Mode =
  (import.meta.env.VITE_BOOKING_MODE as Mode | undefined) ?? "request";
const URL =
  "https://calendar.google.com/calendar/appointments/schedules/AcZssZ1llT9gibVuYAYlH0y53sTTThFzi00EciybJqnBiHhFfvJj0svs-XOS571nfwnQgcvZZfxEH6-F?gv=true";
const AUDIT = [
  "Hi Nurtive team, I'd like to book a Free Brand Audit.",
  "",
  "Contact & Brand Info:",
  "- Phone / WhatsApp:",
  "- Company / Brand Name:",
  "- Website or Social Link:",
  "- Biggest Brand or Growth Challenge:",
].join("\n");
const CFG = {
  businessTimeZone: "Asia/Dhaka",
  offset: "+06:00",
  days: [0, 1, 2, 3, 4],
  start: 540,
  end: 1035,
  breakStart: 765,
  breakEnd: 810,
  length: 45,
  stride: 45,
  noticeHours: 24,
  windowDays: 14,
} as const;
type Slot = { start: string; end: string };
export interface AvailabilityProvider {
  getAvailability(
    i: { from: string; to: string; timeZone: string },
    signal?: AbortSignal,
  ): Promise<Slot[]>;
  createBooking(i: {
    start: string;
    name: string;
    email: string;
    note: string;
    timeZone: string;
    website: string;
  }): Promise<{ ok: true } | { ok: false; error: string }>;
}
const keyIn = (date: Date, zone: string) =>
  new Intl.DateTimeFormat("en-CA", {
    timeZone: zone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
const dhakaIso = (key: string, m: number) =>
  `${key}T${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}:00${CFG.offset}`;
class RequestAvailabilityProvider implements AvailabilityProvider {
  async getAvailability(
    { from, to }: { from: string; to: string; timeZone: string },
    signal?: AbortSignal,
  ) {
    const a = new Date(from),
      b = new Date(to),
      min = Date.now() + CFG.noticeHours * 36e5,
      out: Slot[] = [];
    a.setHours(0, 0, 0, 0);
    for (const d = new Date(a); d < b; d.setDate(d.getDate() + 1)) {
      if (signal?.aborted) throw new DOMException("Aborted", "AbortError");
      const k = keyIn(d, CFG.businessTimeZone),
        weekday = new Date(`${k}T12:00:00${CFG.offset}`).getUTCDay();
      if (!CFG.days.includes(weekday as 0 | 1 | 2 | 3 | 4)) continue;
      for (let m = CFG.start; m + CFG.length <= CFG.end; m += CFG.stride) {
        if (m < CFG.breakEnd && m + CFG.length > CFG.breakStart) continue;
        const s = new Date(dhakaIso(k, m));
        if (s.getTime() < min) continue;
        out.push({
          start: s.toISOString(),
          end: new Date(s.getTime() + CFG.length * 60000).toISOString(),
        });
      }
    }
    return out;
  }
  async createBooking(i: {
    start: string;
    name: string;
    email: string;
    note: string;
    timeZone: string;
    website: string;
  }) {
    if (i.website)
      return { ok: false as const, error: "Unable to send this request." };
    const when = fmt(i.start, i.timeZone);
    location.href = `mailto:nurtivebd@gmail.com?subject=${encodeURIComponent("Call request")}&body=${encodeURIComponent(`Name: ${i.name.trim()}\nEmail: ${i.email.trim()}\nRequested slot (ISO): ${i.start}\nVisitor timezone: ${i.timeZone}\nRequested time: ${when}\n\n${i.note.trim()}`)}`;
    return { ok: true as const };
  }
}
class LiveAvailabilityProvider implements AvailabilityProvider {
  async getAvailability(
    i: { from: string; to: string; timeZone: string },
    signal?: AbortSignal,
  ) {
    const r = await fetch(
      `/api/availability?from=${encodeURIComponent(i.from)}&to=${encodeURIComponent(i.to)}&tz=${encodeURIComponent(i.timeZone)}`,
      { signal },
    );
    if (!r.ok) throw Error("Availability could not be loaded.");
    return r.json();
  }
  async createBooking(i: {
    start: string;
    name: string;
    email: string;
    note: string;
    timeZone: string;
    website: string;
  }) {
    const r = await fetch("/api/book", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(i),
    });
    return r.json();
  }
}
const fmt = (iso: string, zone?: string) =>
  new Date(iso).toLocaleString([], {
    weekday: "short",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZone: zone,
  });
const zoneName = (zone: string) =>
  `${zone.split("/").at(-1)?.replaceAll("_", " ")} (${new Intl.DateTimeFormat("en-US", { timeZone: zone, timeZoneName: "shortOffset" }).formatToParts(new Date()).find((p) => p.type === "timeZoneName")?.value ?? "GMT"})`;

function Scheduler({
  mode,
  onPick,
  onDetails,
}: {
  mode: "request" | "live";
  onPick: (v: boolean) => void;
  onDetails: (v: boolean) => void;
}) {
  const reduced = Boolean(useReducedMotion()),
    zone = useMemo(() => Intl.DateTimeFormat().resolvedOptions().timeZone, []),
    provider = useMemo<AvailabilityProvider>(
      () =>
        mode === "live"
          ? new LiveAvailabilityProvider()
          : new RequestAvailabilityProvider(),
      [mode],
    );
  const [offset, setOffset] = useState(0),
    [slots, setSlots] = useState<Slot[]>([]),
    [date, setDate] = useState(""),
    [slot, setSlot] = useState(""),
    [loading, setLoading] = useState(true),
    [loadError, setLoadError] = useState(""),
    [open, setOpen] = useState(false),
    [name, setName] = useState(""),
    [email, setEmail] = useState(""),
    [note, setNote] = useState(""),
    [website, setWebsite] = useState(""),
    [error, setError] = useState(""),
    [busy, setBusy] = useState(false),
    [success, setSuccess] = useState(false);
  const dateRefs = useRef<(HTMLButtonElement | null)[]>([]),
    slotRefs = useRef<(HTMLButtonElement | null)[]>([]),
    range = useMemo(() => {
      const a = new Date();
      a.setHours(0, 0, 0, 0);
      a.setDate(a.getDate() + offset * 7);
      const b = new Date(a);
      b.setDate(b.getDate() + 7);
      return { a, b };
    }, [offset]),
    days = useMemo(
      () =>
        Array.from({ length: 7 }, (_, i) => {
          const d = new Date(range.a);
          d.setDate(d.getDate() + i);
          return d;
        }),
      [range],
    );
  useEffect(() => {
    const c = new AbortController();
    setLoading(true);
    setLoadError("");
    provider
      .getAvailability(
        {
          from: range.a.toISOString(),
          to: range.b.toISOString(),
          timeZone: zone,
        },
        c.signal,
      )
      .then((v) => {
        setSlots(v);
        setDate((previous) => {
          const nextDate = v.some(
            (item) => keyIn(new Date(item.start), zone) === previous,
          )
            ? previous
            : v[0]
              ? keyIn(new Date(v[0].start), zone)
              : "";
          setSlot(
            v.find((item) => keyIn(new Date(item.start), zone) === nextDate)
              ?.start ?? "",
          );
          return nextDate;
        });
      })
      .catch((e) => {
        if (e.name !== "AbortError")
          setLoadError("Availability could not be loaded.");
      })
      .finally(() => {
        if (!c.signal.aborted) setLoading(false);
      });
    return () => c.abort();
  }, [provider, range, zone]);
  useEffect(() => onPick(Boolean(slot)), [slot, onPick]);
  useEffect(() => onDetails(open), [open, onDetails]);
  const visible = slots.filter((s) => keyIn(new Date(s.start), zone) === date),
    chosen = slots.find((s) => s.start === slot);
  const keys = (
    e: React.KeyboardEvent,
    refs: React.MutableRefObject<(HTMLButtonElement | null)[]>,
    i: number,
  ) => {
    const n =
      e.key === "ArrowRight" || e.key === "ArrowDown"
        ? 1
        : e.key === "ArrowLeft" || e.key === "ArrowUp"
          ? -1
          : 0;
    if (!n) return;
    e.preventDefault();
    let x = i;
    do {
      x = (x + n + refs.current.length) % refs.current.length;
    } while (refs.current[x]?.disabled);
    refs.current[x]?.focus();
    refs.current[x]?.click();
  };
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return setError("Please enter your name.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
      return setError("Please enter a valid work email address.");
    if (!chosen) return;
    setBusy(true);
    setError("");
    try {
      const r = await provider.createBooking({
        start: chosen.start,
        name,
        email,
        note,
        timeZone: zone,
        website,
      });
      r.ok ? setSuccess(true) : setError(r.error);
    } catch {
      setError("We could not send your request. Please try again.");
    } finally {
      setBusy(false);
    }
  };
  if (success && chosen)
    return (
      <div className="request-success" aria-live="polite">
        <CheckCircle2 />
        <h3>Request sent for {fmt(chosen.start, zone)}.</h3>
        <p>We will confirm by email within one business day.</p>
      </div>
    );
  return (
    <div className="request-scheduler">
      <div className="booking-meta">
        <span>
          <i className="dot-lime" />
          45 min
        </span>
        <span>
          <i className="dot-violet" />
          Google Meet
        </span>
        <span>
          <i className="dot-white" />
          {zoneName(zone)}
        </span>
      </div>
      <div className="request-month">
        <strong>
          {range.a.toLocaleDateString([], { month: "long", year: "numeric" })}
        </strong>
        <div>
          <button
            type="button"
            aria-label="Previous week"
            disabled={!offset}
            onClick={() => setOffset((v) => Math.max(0, v - 1))}
          >
            <ChevronLeft />
          </button>
          <button
            type="button"
            aria-label="Next week"
            disabled={offset >= 1}
            onClick={() => setOffset((v) => Math.min(1, v + 1))}
          >
            <ChevronRight />
          </button>
        </div>
      </div>
      <div
        className="request-dates"
        role="radiogroup"
        aria-label="Choose a date"
      >
        {days.map((d, i) => {
          const k = keyIn(d, zone),
            available = slots.some((s) => keyIn(new Date(s.start), zone) === k),
            active = date === k;
          return (
            <button
              ref={(n) => {
                dateRefs.current[i] = n;
              }}
              type="button"
              data-cursor="pick"
              role="radio"
              aria-checked={active}
              tabIndex={active ? 0 : -1}
              disabled={!available}
              className={active ? "is-selected" : ""}
              onKeyDown={(e) => keys(e, dateRefs, i)}
              onClick={() => {
                setDate(k);
                setSlot(
                  slots.find(
                    (item) => keyIn(new Date(item.start), zone) === k,
                  )?.start ?? "",
                );
                setOpen(false);
              }}
              key={k}
            >
              <small>{d.toLocaleDateString([], { weekday: "short" })}</small>
              <b>{d.getDate()}</b>
            </button>
          );
        })}
      </div>
      {loading ? (
        <div className="request-loading">
          <i />
          <i />
          <i />
          <i />
          <i />
          <i />
        </div>
      ) : loadError ? (
        <div className="request-empty" role="alert">
          {loadError}
        </div>
      ) : visible.length ? (
        <>
          <div className="request-slot-heading">
            <span>
              {new Date(`${date}T12:00`).toLocaleDateString([], {
                weekday: "long",
                month: "short",
                day: "numeric",
              })}
            </span>
            <small>{visible.length} times available</small>
          </div>
          <div
            className="request-slots"
            role="radiogroup"
            aria-label="Choose a time"
          >
            {visible.map((s, i) => {
              const active = slot === s.start;
              return (
                <button
                  ref={(n) => {
                    slotRefs.current[i] = n;
                  }}
                  type="button"
                  data-cursor="pick"
                  role="radio"
                  aria-checked={active}
                  tabIndex={active || (!slot && !i) ? 0 : -1}
                  className={active ? "is-selected" : ""}
                  onKeyDown={(e) => keys(e, slotRefs, i)}
                  onClick={() => {
                    setSlot(s.start);
                    setOpen(false);
                  }}
                  key={s.start}
                >
                  {new Date(s.start)
                    .toLocaleTimeString([], {
                      hour: "numeric",
                      minute: "2-digit",
                      timeZone: zone,
                    })
                    .toLowerCase()}
                </button>
              );
            })}
          </div>
        </>
      ) : (
        <div className="request-empty">No openings in this range</div>
      )}
      <p className="visually-hidden" aria-live="polite">
        {chosen ? `Selected ${fmt(chosen.start, zone)}` : ""}
      </p>
      <AnimatePresence initial={false}>
        {open && chosen && (
          <motion.form
            className="request-details"
            onSubmit={submit}
            initial={reduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
          >
            <button
              type="button"
              className="request-back"
              onClick={() => setOpen(false)}
            >
              <ArrowLeft /> Back
            </button>
            <div className="request-details__row">
              <label>
                <span>Name</span>
                <input
                  required
                  aria-describedby={error ? "request-error" : undefined}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </label>
              <label>
                <span>Email</span>
                <input
                  required
                  type="email"
                  aria-describedby={error ? "request-error" : undefined}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </label>
            </div>
            <label>
              <span>What are you working on?</span>
              <textarea
                rows={3}
                value={note}
                onChange={(e) => setNote(e.target.value)}
              />
            </label>
            <label className="request-honeypot">
              Website
              <input
                tabIndex={-1}
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
            </label>
            {error && (
              <p
                id="request-error"
                className="booking-form__error"
                role="alert"
              >
                {error}{" "}
                <a href={URL} target="_blank" rel="noopener noreferrer">
                  Full scheduler
                </a>
              </p>
            )}
            <button
              disabled={busy}
              className="btn-nurtive-lime request-primary magnetic"
              data-magnetic
              data-cursor="book"
            >
              {busy ? "Sending…" : "Send request"}
            </button>
          </motion.form>
        )}
      </AnimatePresence>
      {!open && (
        <button
          type="button"
          disabled={!chosen}
          className="btn-nurtive-lime request-primary magnetic"
          data-magnetic
          data-cursor="book"
          onClick={() => setOpen(true)}
        >
          {chosen ? `Request ${fmt(chosen.start, zone)} →` : "Choose a time"}
        </button>
      )}
      <p className="request-footnote">
        {mode === "live"
          ? "Synced live with Google Calendar."
          : "We confirm every request by email within one business day."}
      </p>
    </div>
  );
}

function Embed() {
  return (
    <div className="embed-fallback">
      <iframe
        src={URL}
        loading="lazy"
        title="Book an appointment with Nurtive on Google Calendar"
      />
    </div>
  );
}

export function ProjectContactSection({
  preselectedScope,
  scheduleSignal = 0,
}: {
  preselectedScope: string;
  scheduleSignal?: number;
}) {
  const reduced = Boolean(useReducedMotion()),
    [tab, setTab] = useState<"schedule" | "message">("schedule"),
    [picked, setPicked] = useState(false),
    [detailsOpen, setDetailsOpen] = useState(false),
    [name, setName] = useState(""),
    [email, setEmail] = useState(""),
    [discipline, setDiscipline] = useState("Marketing + Branding + Website"),
    [details, setDetails] = useState(""),
    [error, setError] = useState(""),
    [sent, setSent] = useState(false);
  useEffect(() => {
    if (scheduleSignal > 0) setTab("schedule");
  }, [scheduleSignal]);
  useEffect(() => {
    if (preselectedScope) {
      setDiscipline(preselectedScope);
      setTab("message");
    }
  }, [preselectedScope]);
  const brief = (audit = false) => {
      setTab("message");
      setSent(false);
      setError("");
      if (audit) {
        setDiscipline("Free Brand Audit");
        setDetails(AUDIT);
      }
      setTimeout(() => document.getElementById("contact-name")?.focus(), 220);
    },
    submit = (e: React.FormEvent) => {
      e.preventDefault();
      const mail = email.trim();
      if (!name.trim()) return setError("Please enter your name.");
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail))
        return setError("Please enter a valid work email address.");
      if (details.trim().length < 10)
        return setError(
          "Please share a brief note about your brand or project goals.",
        );
      setError("");
      setSent(true);
      location.href = `mailto:nurtivebd@gmail.com?subject=${encodeURIComponent(`Project brief: ${discipline}`)}&body=${encodeURIComponent(`Name: ${name.trim()}\nEmail: ${mail}\nScope: ${discipline}\n\n${details.trim()}`)}`;
    };
  const steps = [
    [
      "Pick a time",
      BOOKING_MODE === "live"
        ? "Live availability in your timezone"
        : "Choose a time that suits your timezone",
    ],
    ["Discovery call", "45 minutes over Google Meet"],
    ["Proposal in one day", "Scope, timeline and next steps"],
  ];
  return (
    <section id="contact" className="project-contact">
      <div className="container project-contact__layout">
        <motion.div
          className="project-contact__story"
          initial={reduced ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="project-contact__kicker">
            <i />
            Start a project
          </p>
          <div className="headline-mask">
            <motion.h2
              initial={false}
            >
              Ready to outgrow
              <br />
              your category?
            </motion.h2>
          </div>
          <p className="project-contact__intro">
            Book a discovery call or send a brief. Baseem and our senior leads
            review every note and reply within one business day.
          </p>
          <div
            className={`project-contact__next${detailsOpen ? " is-details" : ""}`}
          >
            <p>What happens next</p>
            <ol>
              {steps.map(([t, c], i) => (
                <motion.li
                  initial={reduced ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className={i === 1 && detailsOpen ? "is-active" : ""}
                  key={t}
                >
                  <i>{!i && picked ? <Check /> : i + 1}</i>
                  <span>
                    <strong>{t}</strong>
                    <small>{c}</small>
                  </span>
                </motion.li>
              ))}
            </ol>
          </div>
          <div className="project-contact__person">
            <span className="project-contact__avatar">
              <img src="/brand/brandnurtive-mark.png" alt="" />
              <i />
            </span>
            <span>
              <strong>Baseem Wazid</strong>
              <small>Founder · replies within one business day</small>
            </span>
          </div>
          <button
            className="project-contact__email"
            type="button"
            onClick={() => brief()}
          >
            Prefer email? Send a brief →
          </button>
        </motion.div>
        <motion.div
          className="project-contact__panel"
          initial={reduced ? false : { opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <header>
            <div className="project-contact__tabs" role="tablist">
              <span className={tab === "message" ? "is-message" : ""} />
              <button
                type="button"
                role="tab"
                aria-selected={tab === "schedule"}
                onClick={() => setTab("schedule")}
              >
                <Calendar />
                Book a call
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={tab === "message"}
                onClick={() => setTab("message")}
              >
                <Mail />
                Send a brief
              </button>
            </div>
            <a
              data-cursor="open"
              href={URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Full scheduler <ArrowUpRight />
            </a>
          </header>
          <AnimatePresence mode="wait" initial={false}>
            {tab === "schedule" ? (
              <motion.div
                key="schedule"
                className="project-contact__content"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
              >
                {BOOKING_MODE === "embed" ? (
                  <Embed />
                ) : (
                  <Scheduler
                    mode={BOOKING_MODE === "live" ? "live" : "request"}
                    onPick={setPicked}
                    onDetails={setDetailsOpen}
                  />
                )}
              </motion.div>
            ) : sent ? (
              <div className="booking-submitted">
                <CheckCircle2 />
                <h3>Your email draft is ready.</h3>
                <p>
                  We opened your email app with the brief addressed to Nurtive.
                  The message is only sent after you review and send it there.
                </p>
                <button
                  className="btn-nurtive-outline"
                  onClick={() => setSent(false)}
                >
                  Prepare another brief
                </button>
              </div>
            ) : (
              <motion.form
                key="brief"
                className="booking-form"
                onSubmit={submit}
                noValidate
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div className="booking-form__row">
                  <label>
                    <span>Name</span>
                    <input
                      id="contact-name"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                    />
                  </label>
                  <label>
                    <span>Work email</span>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                    />
                  </label>
                </div>
                <label>
                  <span>What do you need help with?</span>
                  <select
                    value={discipline}
                    onChange={(e) => setDiscipline(e.target.value)}
                  >
                    {[
                      "Marketing + Branding + Website",
                      "Free Brand Audit",
                      "Marketing",
                      "Branding",
                      "Website",
                      "Brand & Web Care (Monthly Retainer)",
                      "Full Growth Partner (Monthly Retainer)",
                      "Brand & Web Care (Launch Sprint)",
                      "Full Growth Partner (Launch Sprint)",
                    ].map((x) => (
                      <option key={x}>{x}</option>
                    ))}
                  </select>
                </label>
                <label>
                  <span>Project brief</span>
                  <textarea
                    rows={discipline === "Free Brand Audit" ? 7 : 4}
                    required
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="Tell us about your brand, timeline, and growth goals…"
                  />
                </label>
                {error && (
                  <p className="booking-form__error" role="alert">
                    {error}
                  </p>
                )}
                <button
                  className="btn-nurtive-lime request-primary magnetic"
                  data-magnetic
                  data-cursor="book"
                >
                  Prepare email brief <ArrowRight />
                </button>
                <p className="booking-form__note">
                  This opens your email app. Nothing is submitted automatically.
                </p>
                <button
                  className="booking-audit-link"
                  type="button"
                  onClick={() => brief(true)}
                >
                  Book a Free Brand Audit
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
