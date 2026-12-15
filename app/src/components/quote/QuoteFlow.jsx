/**
 * QuoteFlow.jsx
 * The 7-step quote sheet: project type → location → property → plans →
 * budget → timing → contact details, then a result screen. This one component owns
 * the step state and every answer; the step bodies are presentational.
 *
 * Rules it keeps:
 * - Next stays disabled until the current question is answered
 * - It never moves on by itself; the visitor always presses Next
 * - Concept only: the "lead" is saved to localStorage for the demo and
 *   nothing is sent anywhere
 * Used in: App.jsx
 */
import { useEffect, useRef, useState } from 'react';
import { useUi } from '../../context/UiContext';
import { areas, budgetLabel, ownership, plans, projectTypes, questionSteps, timings } from '../../data/quote';
import { demoToasts } from '../../data/site';
import { lenisStore } from '../../lib/lenis';
import { eventPreview, scoreLead } from '../../lib/leadScore';
import { captureClickIds, captureSource } from '../../lib/source';
import { DemoLink, inlineLinkClass } from '../ui/Actions';
import { CloseIcon } from '../ui/Icons';
import BudgetDial from './BudgetDial';
import { ChoiceOptions, TypeOptions } from './Options';
import QuoteResult from './QuoteResult';

const STEP_COUNT = questionSteps.length;
/** Time for the sheet/step transition before moving focus into it (ms). */
const FOCUS_DELAY = 350;

const emptyAnswers = { type: [], area: null, own: null, plans: null, budget: null, when: null };
const emptyForm = { name: '', phone: '', email: '', website: '', consent: false };

/**
 * Restarts a one-shot CSS animation class (used for the error shake).
 * @param {HTMLElement|null} el
 * @param {string} cls
 */
const replayClass = (el, cls) => {
  if (!el) return;
  el.classList.remove(cls);
  void el.offsetWidth; // force a reflow so the browser sees the class as new
  el.classList.add(cls);
};

/**
 * @returns {JSX.Element}
 */
export default function QuoteFlow() {
  const { quote, closeQuote } = useUi();
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1); // 1 forward, -1 back: decides which way panels slide
  const [answers, setAnswers] = useState(emptyAnswers);
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [result, setResult] = useState(null);
  // UTM/referrer source and ad click IDs, captured once when the page loads
  const [source] = useState(captureSource);
  const [clickIds] = useState(captureClickIds);

  const bodyRef = useRef(null);
  const formRef = useRef(null);
  const consentRef = useRef(null);
  const focusTimer = useRef(0);

  const done = step >= STEP_COUNT;
  const activeId = done ? 'done' : questionSteps[step].id;

  /** After the slide-in, put keyboard focus on the first control of the visible step. */
  const focusActiveStep = () => {
    clearTimeout(focusTimer.current);
    focusTimer.current = setTimeout(() => {
      bodyRef.current?.querySelector('.qs.on button, .qs.on input')?.focus({ preventScroll: true });
    }, FOCUS_DELAY);
  };
  // Cancel a pending focus if the sheet unmounts
  useEffect(() => () => clearTimeout(focusTimer.current), []);

  // Opening: apply the button's preset project type (it becomes the main
  // job), restart from step 1 if the last visit finished, focus the step.
  useEffect(() => {
    if (!quote.request) return;
    const pre = quote.preset;
    if (pre && projectTypes[pre]) {
      setAnswers((a) => (a.type.includes(pre) ? a : { ...a, type: [pre, ...a.type] }));
    }
    setStep((s) => (s >= STEP_COUNT ? 0 : s));
    setDir(1);
    focusActiveStep();
  }, [quote.request]);

  // While open: lock page scroll (body + Lenis) and close on Escape.
  // Cleanup unlocks scrolling and removes the key listener.
  useEffect(() => {
    if (!quote.open) return undefined;
    document.body.style.overflow = 'hidden';
    lenisStore.current?.stop();
    const onKey = (e) => {
      if (e.key === 'Escape') closeQuote();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      lenisStore.current?.start();
      window.removeEventListener('keydown', onKey);
    };
  }, [quote.open, closeQuote]);

  /** True when the visible question has an answer. The details step validates on send instead. */
  const isAnswered = () => {
    if (activeId === 'type') return answers.type.length > 0;
    if (activeId === 'budget') return answers.budget !== null;
    if (activeId === 'you') return true;
    return !!answers[activeId];
  };

  const setAnswer = (key, v) => setAnswers((a) => ({ ...a, [key]: v }));

  /** Adds or removes a project type; the first one picked stays the main job. */
  const toggleType = (key) =>
    setAnswers((a) => ({
      ...a,
      type: a.type.includes(key) ? a.type.filter((t) => t !== key) : [...a.type, key],
    }));

  const goBack = () => {
    setStep((s) => Math.max(0, s - 1));
    setDir(-1);
  };

  const goNext = () => {
    if (done) {
      closeQuote();
      return;
    }
    if (activeId === 'you') {
      submit();
      return;
    }
    if (!isAnswered()) return;
    setStep((s) => s + 1);
    setDir(1);
    focusActiveStep();
  };

  /** Validates the details, then "sends" (stores locally) and shows the result. */
  const submit = async () => {
    const name = form.name.trim();
    // Accept +27 / 27 prefixes and any spacing; SA mobiles start 06, 07 or 08
    const phone = form.phone.replace(/\D/g, '').replace(/^27/, '0');
    const email = form.email.trim();
    const errs = {
      name: name.length <= 1,
      phone: !/^0[6-8]\d{8}$/.test(phone),
      email: !/^\S+@\S+\.\S+$/.test(email),
    };
    setErrors(errs);

    let ok = !errs.name && !errs.phone && !errs.email;
    if (!form.consent) {
      ok = false;
      replayClass(consentRef.current, 'shake');
    }
    if (!ok) {
      replayClass(formRef.current, 'shake');
      const first = ['name', 'phone', 'email'].find((k) => errs[k]);
      if (first) document.getElementById(`q-${first}`)?.focus();
      return;
    }

    // Honeypot: if form.website has a value a bot filled it in. The concept
    // accepts it silently like any lead; the live site should flag it server
    // side rather than tell the bot it was caught.
    // TODO(client): flag honeypot leads in the form endpoint before go-live

    const main = answers.type[0] || 'build';
    const score = scoreLead(answers);
    const lead = {
      name,
      phone,
      email,
      ...answers,
      budget: budgetLabel(answers.budget),
      score: score.total,
      tier: score.tier,
      source,
      click_ids: clickIds,
      at: new Date().toString(),
    };
    // Hashing is async (Web Crypto), so the preview is ready before the result shows
    const event = await eventPreview(score, lead, main, clickIds);
    try {
      localStorage.setItem('jk_demo_lead', JSON.stringify(lead));
    } catch {
      // Storage blocked: the demo still shows the result
    }
    try {
      navigator.vibrate?.(18); // small tap of confirmation on Android
    } catch {
      // Vibration not allowed: ignore
    }

    // `id` changes on every send so the result screen remounts fresh (panel
    // closed, meter empty, tick redrawn), like the original rebuilding its HTML
    setResult((r) => ({ id: (r?.id ?? 0) + 1, firstName: name.split(' ')[0], main, plans: answers.plans, score, event }));
    setStep(STEP_COUNT);
    setDir(1);
  };

  // ── Header: progress text, bar and live answer summary ──
  const nextLabel = questionSteps[step + 1]?.label;
  const secondsLeft = Math.max(0, Math.round((STEP_COUNT - step) * 10));
  const summary = [
    answers.type.length ? answers.type.map((t) => projectTypes[t].label).join(' + ') : null,
    answers.area,
    answers.own,
    answers.plans,
    budgetLabel(answers.budget),
    answers.when,
  ].filter(Boolean);
  // Chips re-pop whenever the answers or step change, as in the original
  const summaryKey = `${step}|${summary.join('|')}`;

  // Preview photo follows the main job, with a short fade between photos
  const previewTarget = `/img/${projectTypes[answers.type[0] || 'build'].img}.webp`;
  const [preview, setPreview] = useState({ src: previewTarget, visible: true });
  useEffect(() => {
    if (preview.src === previewTarget) {
      // Target flipped back within the fade (fast double tap): just show it again
      setPreview((p) => (p.visible ? p : { ...p, visible: true }));
      return undefined;
    }
    setPreview((p) => ({ ...p, visible: false }));
    const t = setTimeout(() => setPreview({ src: previewTarget, visible: true }), 150);
    // Cleanup cancels the swap if the main job changes again within 150ms
    return () => clearTimeout(t);
  }, [previewTarget]);

  /** Class list for a step panel: visible, or parked left/right of the viewport. */
  const panel = (id, extra = '') => {
    const on = id === activeId;
    return `qs ${extra} ${on ? 'on' : ''} ${!on && dir < 0 ? 'back' : ''}`;
  };

  /** Shared field markup for the details form. */
  const field = (key, label, error, inputProps) => (
    <div className={`fld ${errors[key] ? 'err' : ''}`}>
      <label htmlFor={`q-${key}`}>{label}</label>
      <input
        id={`q-${key}`}
        name={key}
        required
        value={form[key]}
        onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
        {...inputProps}
      />
      <span className="e">{error}</span>
    </div>
  );

  return (
    <div className={`qf ${quote.open ? 'on' : ''}`} aria-hidden={!quote.open}>
      <div className="bd" onClick={closeQuote} />
      <div className="sheet" role="dialog" aria-modal="true" aria-labelledby="qmeta">
        {/* ── Header ── */}
        <div className="qh">
          <div className="top">
            <div className="meta" id="qmeta">
              {done ? (
                <b>All done</b>
              ) : (
                <>
                  {/* Built as single strings so each renders as one text run, like the original */}
                  <b>{`Question ${step + 1} of ${STEP_COUNT}`}</b>
                  {`${nextLabel ? ` · Next: ${nextLabel}` : ''} · about ${secondsLeft} sec left`}
                </>
              )}
            </div>
            <button type="button" className="x" aria-label="Close" onClick={closeQuote}>
              <CloseIcon />
            </button>
          </div>
          <div className="pbar">
            <i style={{ width: `${done ? 100 : (step / STEP_COUNT) * 100}%` }} />
          </div>
          <div className="prev">
            <img src={preview.src} alt="" loading="lazy" style={{ opacity: preview.visible ? 1 : 0 }} />
            <div className="sum" key={summaryKey}>
              {summary.length ? summary.map((s) => <span key={s}>{s}</span>) : <em>Your answers show up here</em>}
            </div>
          </div>
        </div>

        {/* ── Steps (all mounted; only the active one shows) ── */}
        {/* data-lenis-prevent: let the result screen scroll natively inside the sheet */}
        <div className="qb" ref={bodyRef} data-lenis-prevent="">
          <div className={panel('type')}>
            <h3>What are you planning?</h3>
            <p className="hint">Pick everything that applies. Your first pick is the main job.</p>
            <TypeOptions selected={answers.type} onToggle={toggleType} />
          </div>

          <div className={panel('area')}>
            <h3>Where is the property?</h3>
            <p className="hint">We work across Johannesburg&apos;s northern suburbs.</p>
            <ChoiceOptions options={areas} value={answers.area} onPick={(v) => setAnswer('area', v)} />
          </div>

          <div className={panel('own')}>
            <h3>Is it your property?</h3>
            <p className="hint">So we know who to plan the site meeting with.</p>
            <ChoiceOptions options={ownership} value={answers.own} onPick={(v) => setAnswer('own', v)} />
          </div>

          <div className={panel('plans')}>
            <h3>Do you have plans?</h3>
            <p className="hint">No plans is fine. We measure on site.</p>
            <ChoiceOptions options={plans} value={answers.plans} onPick={(v) => setAnswer('plans', v)} />
          </div>

          <div className={panel('budget')}>
            <h3>Roughly what budget do you have in mind?</h3>
            <p className="hint">Drag or flick the ruler. A rough number helps us suggest the right scope.</p>
            <BudgetDial value={answers.budget} onChange={(v) => setAnswer('budget', v)} active={activeId === 'budget'} />
          </div>

          <div className={panel('when')}>
            <h3>When would you like to start?</h3>
            <p className="hint">Good builders book up, so earlier is easier to plan.</p>
            <ChoiceOptions options={timings} value={answers.when} onPick={(v) => setAnswer('when', v)} />
          </div>

          <form
            ref={formRef}
            className={panel('you', 'form')}
            noValidate
            onSubmit={(e) => {
              // The send button lives in the sheet footer; never do a real form post
              e.preventDefault();
            }}
          >
            <h3>Where should we send your quote?</h3>
            <p className="hint">Ashley&apos;s team will call to set up a site meeting.</p>
            {field('name', 'Name', 'Please add your name', { autoComplete: 'name' })}
            {field('phone', 'Mobile number', 'Please add a South African mobile number', {
              type: 'tel',
              inputMode: 'tel',
              autoComplete: 'tel',
              placeholder: '082 123 4567',
            })}
            {field('email', 'Email', 'Please check your email address', {
              type: 'email',
              inputMode: 'email',
              autoComplete: 'email',
            })}
            {/* Honeypot: off-screen field that people never see or fill in */}
            <div className="hp" aria-hidden="true">
              <label>
                Website
                <input
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={(e) => setForm((f) => ({ ...f, website: e.target.value }))}
                />
              </label>
            </div>
            <label className="consent" ref={consentRef}>
              <input
                type="checkbox"
                checked={form.consent}
                onChange={(e) => setForm((f) => ({ ...f, consent: e.target.checked }))}
              />
              <span>
                I agree that Jukka may contact me about this project, and I accept the{' '}
                <DemoLink message={demoToasts.privacy} className={inlineLinkClass}>
                  privacy policy
                </DemoLink>
                .
              </span>
            </label>
          </form>

          <div className={panel('done', 'res')}>
            {result && <QuoteResult key={result.id} {...result} source={source} />}
          </div>
        </div>

        {/* ── Footer buttons ── */}
        <div className="qf-foot">
          <button type="button" className="btn bk" style={{ display: step && !done ? undefined : 'none' }} onClick={goBack}>
            Back
          </button>
          <button type="button" className="btn btn-main" disabled={!done && !isAnswered()} onClick={goNext}>
            {done ? 'Close' : activeId === 'you' ? 'Send my project details' : 'Next'}
          </button>
        </div>
      </div>
    </div>
  );
}
