import type { ComponentChildren, RefObject } from 'preact';
import { useEffect, useId, useMemo, useRef, useState } from 'preact/hooks';
import { detectCapabilities, isSupportedBrowser } from '../engine/capabilities';
import { MAX_FILES, MAX_FILE_BYTES } from '../engine/limits';
import { uniqueNames } from '../engine/names';
import { Pool } from '../engine/pool';
import type { Capabilities, ConvertOptions, Target } from '../engine/types';
import { failureText } from '../i18n/failure';
import { parts, say } from '../i18n/say';
import { en, type UiMessages } from '../i18n/ui/en';
import { formatBytes, sizeChange } from './format';
import { Report } from './Report';
import { saveAs } from './save';
import { ConverterStore, defaultOptions, selectedOutputs, totals, useStore, type Item, type State } from './store';
import './converter.css';

export interface Sample {
  label: string;
  url: string;
}

export interface ConverterProps {
  /** What the page converts from, as it should read in the drop zone: "AVIF", "JFIF", "WebP", "image". */
  sourceLabel: string;
  /** `accept` attribute for the file picker. Dropped and pasted files are not filtered by it. */
  accept: string;
  target: Target;
  /** How animated input is exported to start with. Default: one file per frame. */
  animation?: ConvertOptions['animation'];
  /** Let the visitor switch between PNG and JPG output (home page). */
  chooseTarget?: boolean;
  /** Always show the keep-original / re-encode choice (JFIF to JPG). */
  offerKeepJpeg?: boolean;
  samples?: Sample[];
  /** The page's language. An English page gives none: the converter carries the English messages. */
  messages?: UiMessages;
}

const WIDE_PRIMARIES = new Set([9, 11, 12]); // BT.2020, DCI-P3, Display P3
const MAX_MB = MAX_FILE_BYTES / (1024 * 1024);
const ZIP_NAME = 'avifbox-images.zip';

/** The format a page takes that can hold an animation, by its `accept`: none for JPG and JFIF, AVIF where all are taken. */
const movingFormat = (accept: string): string | undefined =>
  ['AVIF', 'WebP', 'PNG'].find((format) => accept.includes(`image/${format.toLowerCase()}`));

export default function Converter(props: ConverterProps) {
  const m = props.messages ?? en;
  const c = m.converter;
  const store = useMemo(() => new ConverterStore(new Pool(), defaultOptions(props.target, props.animation), m), []);
  const state = useStore(store);
  const { items, notice } = state;
  const [capabilities, setCapabilities] = useState<Capabilities | null>(null);
  const [supported, setSupported] = useState(true);
  const [dragging, setDragging] = useState(false);
  const [zipping, setZipping] = useState(false);
  // Something the visitor asked for that could not be done; shown where notices go.
  const [problem, setProblem] = useState<string | null>(null);
  const picker = useRef<HTMLInputElement>(null);
  const chooser = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setSupported(isSupportedBrowser());
    setCapabilities(detectCapabilities());
  }, []);

  // The whole page is a drop target, and Ctrl+V works wherever the focus is.
  useEffect(() => {
    let depth = 0;
    const hasFiles = (event: DragEvent) => event.dataTransfer?.types.includes('Files') ?? false;
    const onEnter = (event: DragEvent) => {
      if (!hasFiles(event)) return;
      depth++;
      setDragging(true);
    };
    const onLeave = () => {
      depth = Math.max(0, depth - 1);
      if (depth === 0) setDragging(false);
    };
    const onOver = (event: DragEvent) => {
      if (hasFiles(event)) event.preventDefault();
    };
    const onDrop = (event: DragEvent) => {
      const files = [...(event.dataTransfer?.files ?? [])];
      if (files.length === 0) return;
      event.preventDefault();
      depth = 0;
      setDragging(false);
      store.add(files);
    };
    const onPaste = (event: ClipboardEvent) => {
      const files = [...(event.clipboardData?.files ?? [])];
      if (files.length === 0) return;
      event.preventDefault();
      store.add(files);
    };
    document.addEventListener('dragenter', onEnter);
    document.addEventListener('dragleave', onLeave);
    document.addEventListener('dragover', onOver);
    document.addEventListener('drop', onDrop);
    document.addEventListener('paste', onPaste);
    return () => {
      document.removeEventListener('dragenter', onEnter);
      document.removeEventListener('dragleave', onLeave);
      document.removeEventListener('dragover', onOver);
      document.removeEventListener('drop', onDrop);
      document.removeEventListener('paste', onPaste);
    };
  }, [store]);

  const addSample = async (sample: Sample) => {
    setProblem(null);
    try {
      const response = await fetch(sample.url);
      if (!response.ok) throw new Error(String(response.status));
      const name = sample.url.split('/').pop() ?? 'sample.avif';
      store.add([new File([await response.blob()], name, { type: response.headers.get('content-type') ?? '' })]);
    } catch {
      setProblem(c.sampleFailed);
    }
  };

  const downloadAll = async () => {
    setZipping(true);
    setProblem(null);
    try {
      const { downloadZip } = await import('client-zip');
      const outputs = selectedOutputs(store.getState());
      // A frame of one file can share its name with another file; inside an archive they must differ.
      const names = uniqueNames(outputs.map((output) => output.name));
      const files = outputs.map((output, i) => ({ name: names[i], input: output.blob, lastModified: new Date() }));
      saveAs(await downloadZip(files).blob(), ZIP_NAME);
    } catch {
      setProblem(c.zipFailed);
    } finally {
      setZipping(false);
    }
  };

  const clearAll = () => {
    store.clear();
    chooser.current?.focus(); // the button that was pressed is gone; do not drop keyboard users at the top of the page
  };

  const sum = totals(state);
  const pending = sum.files - sum.done - sum.failed;
  const moving = movingFormat(props.accept);

  return (
    <div class="cv">
      <div class="cv-drop" data-testid="dropzone" data-dragging={dragging ? '' : undefined}>
        <p class="cv-drop-title">{say(m.lang, c.drop, { source: props.sourceLabel })}</p>
        {supported ? (
          <p class="cv-drop-actions">
            <button ref={chooser} type="button" class="btn btn-primary" onClick={() => picker.current?.click()}>
              {c.choose}
            </button>
            <span>{parts(m.lang, c.paste, { ctrl: <kbd>Ctrl</kbd>, v: <kbd>V</kbd> })}</span>
          </p>
        ) : (
          <p class="cv-unsupported" role="alert">
            {c.unsupportedBrowser}
          </p>
        )}
        <input
          ref={picker}
          type="file"
          multiple
          hidden
          accept={props.accept}
          onChange={(event) => {
            store.add([...(event.currentTarget.files ?? [])]);
            event.currentTarget.value = '';
          }}
        />
        <ul class="cv-facts">
          <li>{say(m.lang, c.perBatch, { count: MAX_FILES })}</li>
          <li>{say(m.lang, c.perFile, { mb: MAX_MB })}</li>
          {moving && <li>{say(m.lang, c.animated, { format: moving })}</li>}
          <li>{c.onDevice}</li>
        </ul>
        {props.samples && props.samples.length > 0 && (
          <p class="cv-samples">
            <span>{c.trySample}</span>
            {props.samples.map((sample) => (
              <button type="button" class="btn btn-quiet" onClick={() => addSample(sample)}>
                {sample.label}
              </button>
            ))}
          </p>
        )}
      </div>

      <Settings
        props={props}
        state={state}
        capabilities={capabilities}
        moving={moving}
        m={m}
        onChange={(patch) => store.setOptions(patch)}
      />

      {capabilities && !capabilities.exact && (
        <p class="cv-warning" role="note">
          {c.noise}
        </p>
      )}

      <p class="cv-notice" role="status">
        {problem ?? notice}
      </p>

      {/* Always present, so screen readers announce progress from the first file on. */}
      <p class="sr-only" aria-live="polite">
        {items.length === 0
          ? ''
          : pending > 0
            ? say(m.lang, c.progress, { done: sum.done + sum.failed, total: sum.files })
            : say(m.lang, sum.failed > 0 ? c.readyFailed : c.ready, { done: sum.done, failed: sum.failed })}
      </p>

      {items.length > 0 && (
        <section class="cv-results" aria-label={c.results}>
          <header class="cv-summary">
            <p>
              {pending > 0 ? (
                parts(m.lang, c.converting, {
                  done: <strong>{sum.done + sum.failed}</strong>,
                  total: <strong>{sum.files}</strong>,
                })
              ) : (
                <>
                  {parts(m.lang, c.filesReady, { count: sum.done, done: <strong>{sum.done}</strong> })}
                  {sum.failed > 0 && say(m.lang, c.failedToo, { failed: sum.failed })}
                </>
              )}
              {sum.outputs > 0 && (
                <span class="cv-summary-size">
                  {formatBytes(sum.inputBytes, m.lang)} → {formatBytes(sum.outputBytes, m.lang)} ·{' '}
                  {sizeChange(sum.inputBytes, sum.outputBytes, m)}
                </span>
              )}
            </p>
            <div class="cv-summary-actions">
              {sum.outputs > 1 && (
                <button type="button" class="btn btn-primary" disabled={pending > 0 || zipping} onClick={downloadAll}>
                  {zipping ? c.packing : say(m.lang, c.downloadAll, { count: sum.outputs })}
                </button>
              )}
              <button type="button" class="btn" onClick={clearAll}>
                {c.clearAll}
              </button>
            </div>
          </header>
          <ul class="cv-list" aria-label={c.files}>
            {items.map((item) => (
              <Row
                key={item.id}
                item={item}
                canStepFrames={capabilities?.frames ?? true}
                store={store}
                m={m}
                fallbackFocus={chooser}
              />
            ))}
          </ul>
          {sum.failed > 0 && <Report errors={items.flatMap((item) => item.error ?? [])} messages={m} />}
        </section>
      )}
    </div>
  );
}

// ---------- settings ----------

interface Option<T> {
  value: T;
  label: string;
  hint?: string;
}

function Choice<T extends string>(props: {
  legend: string;
  value: T;
  options: Option<T>[];
  onChange(value: T): void;
  disabled?: boolean;
  note?: ComponentChildren;
}) {
  const name = useId();
  return (
    <fieldset class="cv-choice" disabled={props.disabled}>
      <legend>{props.legend}</legend>
      <div class="cv-choice-options">
        {props.options.map((option) => (
          <div class="cv-option">
            <label>
              <input
                type="radio"
                name={name}
                checked={props.value === option.value}
                aria-describedby={option.hint ? `${name}-${option.value}` : undefined}
                onChange={() => props.onChange(option.value)}
              />
              <span>{option.label}</span>
            </label>
            {option.hint && <small id={`${name}-${option.value}`}>{option.hint}</small>}
          </div>
        ))}
      </div>
      {props.note && <p class="cv-note">{props.note}</p>}
    </fieldset>
  );
}

function Settings(props: {
  props: ConverterProps;
  state: State;
  capabilities: Capabilities | null;
  moving?: string;
  m: UiMessages;
  onChange(patch: Partial<ConvertOptions>): void;
}) {
  const { state, capabilities, onChange } = props;
  const t = props.m.settings;
  const { options, items } = state;
  const id = useId();
  const [quality, setQuality] = useState(options.quality);
  const [advanced, setAdvanced] = useState(false);

  const details = items.flatMap((item) => (item.detail ? [item.detail] : []));
  const hasAnimation = details.some((d) => d.info.animated);
  const hasHdr = details.some((d) => d.info.hdr !== null);
  const hasWideGamut = details.some((d) => d.info.hdr !== null || WIDE_PRIMARIES.has(d.info.cicp?.primaries ?? 0));
  const hasJpegInput = details.some((d) => d.info.format === 'jpeg');
  // Flagged, not opened: expanding it would push the results away from under the pointer.
  const relevant = hasAnimation || hasHdr || hasWideGamut;

  const isPng = options.target === 'png';
  const isAvif = options.target === 'avif';
  const isWebp = options.target === 'webp';
  const isGif = options.target === 'gif';
  const srgbOnly = isAvif || isWebp || isGif;
  const keepChoice = options.target === 'jpg' && (props.props.offerKeepJpeg || hasJpegInput);
  const fill = options.background ?? '#ffffff';

  const transparency = (
    <fieldset class="cv-choice">
      <legend>{t.transparency}</legend>
      <div class="cv-inline">
        <label>
          <input
            type="checkbox"
            checked={options.background !== null}
            onChange={(event) => onChange({ background: event.currentTarget.checked ? fill : null })}
          />
          <span>{t.fill}</span>
        </label>
        <label class="cv-colour">
          <span class="sr-only">{t.background}</span>
          <input
            type="color"
            value={fill}
            disabled={options.background === null}
            onChange={(event) => onChange({ background: event.currentTarget.value })}
          />
        </label>
      </div>
      <small>{t.alphaKept}</small>
    </fieldset>
  );

  const qualitySlider = (
    <div class="cv-inline">
      <label for={`${id}-quality`}>{t.quality}</label>
      <input
        id={`${id}-quality`}
        type="range"
        min="1"
        max="100"
        value={quality}
        onInput={(event) => setQuality(Number(event.currentTarget.value))}
        onChange={(event) => onChange({ quality: Number(event.currentTarget.value) })}
      />
      <output for={`${id}-quality`}>{quality}</output>
    </div>
  );

  return (
    <form class="cv-settings" aria-label={t.label} onSubmit={(event) => event.preventDefault()}>
      <div class="cv-core">
        {props.props.chooseTarget && (
          <Choice
            legend={t.convertTo}
            value={options.target}
            options={[
              { value: 'png', label: 'PNG' },
              { value: 'jpg', label: 'JPG' },
              { value: 'avif', label: 'AVIF' },
            ]}
            onChange={(target) => {
              // AVIF and JPG use different quality scales (60 vs 90); reset when crossing between them.
              if ((target === 'avif') !== (options.target === 'avif')) {
                const nextQuality = defaultOptions(target).quality;
                setQuality(nextQuality);
                onChange({ target, quality: nextQuality });
              } else {
                onChange({ target });
              }
            }}
          />
        )}

        {isPng ? (
          <>
            <Choice
              legend={t.pngType}
              value={options.pngMode}
              options={[
                { value: 'truecolor', label: t.truecolor, hint: t.truecolorHint },
                { value: 'optimized', label: t.optimized, hint: t.optimizedHint },
              ]}
              onChange={(pngMode) => onChange({ pngMode })}
            />
            {transparency}
          </>
        ) : isAvif ? (
          <>
            <fieldset class="cv-choice">
              <legend>{t.avifOutput}</legend>
              {qualitySlider}
              <small>{t.avifHint}</small>
            </fieldset>
            {transparency}
          </>
        ) : isWebp ? (
          <>
            <fieldset class="cv-choice">
              <legend>{t.webpOutput}</legend>
              {qualitySlider}
              <small>{t.webpHint}</small>
            </fieldset>
            {transparency}
          </>
        ) : isGif ? (
          <>
            <fieldset class="cv-choice">
              <legend>{t.gifOutput}</legend>
              <small>{say(props.m.lang, t.gifHint, { format: props.moving ?? '' })}</small>
            </fieldset>
            {transparency}
          </>
        ) : (
          <>
            {keepChoice && (
              <Choice
                legend={t.jpegInput}
                value={options.keepJpeg ? 'keep' : 'reencode'}
                options={[
                  { value: 'keep', label: t.keep, hint: t.keepHint },
                  { value: 'reencode', label: t.reencode, hint: t.reencodeHint },
                ]}
                onChange={(value) => onChange({ keepJpeg: value === 'keep' })}
              />
            )}
            <fieldset class="cv-choice">
              <legend>{t.jpgOutput}</legend>
              {qualitySlider}
              <div class="cv-inline">
                <label class="cv-colour">
                  <span>{t.background}</span>
                  <input
                    type="color"
                    value={fill}
                    onChange={(event) => onChange({ background: event.currentTarget.value })}
                  />
                </label>
              </div>
              <small>{t.jpgHint}</small>
            </fieldset>
          </>
        )}
      </div>

      <details class="cv-advanced" open={advanced} onToggle={(event) => setAdvanced(event.currentTarget.open)}>
        <summary>
          {t.advanced}
          {relevant && <span class="cv-flag">{t.used}</span>}
        </summary>
        <div class="cv-advanced-body">
          {isPng ? (
            <Choice
              legend={t.animation}
              value={options.animation}
              options={[
                { value: 'frames', label: t.frames, hint: t.framesHint },
                { value: 'apng', label: t.apng, hint: t.apngHint },
              ]}
              onChange={(animation) => onChange({ animation })}
              note={capabilities && !capabilities.frames ? t.noFrames : undefined}
            />
          ) : (
            <fieldset class="cv-choice">
              <legend>{t.animation}</legend>
              <p class="cv-note">
                {isGif
                  ? capabilities && !capabilities.frames
                    ? t.noFrames
                    : t.gifAnimated
                  : isAvif
                    ? t.avifStill
                    : isWebp
                      ? t.webpStill
                      : t.jpgStill}
              </p>
            </fieldset>
          )}
          <Choice
            legend={t.tone}
            value={options.tone}
            options={[
              { value: 'brightness', label: t.brightness, hint: t.brightnessHint },
              { value: 'colour', label: t.colour, hint: t.colourHint },
            ]}
            onChange={(tone) => onChange({ tone })}
          />
          <Choice
            legend={t.profile}
            value={options.gamut}
            options={[
              { value: 'srgb', label: 'sRGB', hint: t.srgbHint },
              { value: 'display-p3', label: 'Display P3', hint: t.p3Hint },
            ]}
            onChange={(gamut) => onChange({ gamut })}
            disabled={srgbOnly || (capabilities !== null && !capabilities.p3)}
            note={
              isAvif
                ? t.avifSrgb
                : isWebp
                  ? t.webpSrgb
                  : isGif
                    ? t.gifSrgb
                    : capabilities && !capabilities.p3
                      ? t.noP3
                      : undefined
            }
          />
        </div>
      </details>
    </form>
  );
}

// ---------- results ----------

function badges(item: Item, canStepFrames: boolean, { lang, badges: b }: UiMessages): string[] {
  const detail = item.detail;
  if (!detail) return [];
  const out: string[] = [];
  if (detail.frameCount > 1) out.push(say(lang, b.frames, { count: detail.frameCount }));
  else if (detail.info.animated) out.push(canStepFrames ? b.firstFrame : b.firstFrameOnly);
  if (detail.info.hdr)
    out.push(say(lang, detail.toneMapped ? b.toneMapped : b.byBrowser, { hdr: detail.info.hdr.toUpperCase() }));
  if (detail.info.bitDepth > 8) out.push(say(lang, b.depth, { depth: detail.info.bitDepth }));
  if (!detail.info.hdr && WIDE_PRIMARIES.has(detail.info.cicp?.primaries ?? 0)) out.push(b.wide);
  return out;
}

interface RowProps {
  item: Item;
  canStepFrames: boolean;
  store: ConverterStore;
  m: UiMessages;
  /** Where focus goes when the last row is removed. */
  fallbackFocus: RefObject<HTMLButtonElement | null>;
}

function Row({ item, canStepFrames, store, m, fallbackFocus }: RowProps) {
  const r = m.row;
  const { detail, outputs } = item;
  const single = outputs.length === 1 && outputs[0].frame === null ? outputs[0] : null;
  const frames = single ? [] : outputs;
  const outputBytes = outputs.reduce((sum, output) => sum + output.blob.size, 0);
  const chosen = frames.filter((output) => output.selected).length;

  return (
    <li class="cv-row" data-status={item.status}>
      <div class="cv-thumb" aria-hidden="true">
        {(single ?? frames[0]) && <img src={(single ?? frames[0]).url} alt="" loading="lazy" decoding="async" />}
      </div>
      <div class="cv-main">
        <p class="cv-name">{item.file.name}</p>
        <p class="cv-meta">
          {detail && (
            <span>
              {detail.width}×{detail.height}
            </span>
          )}
          {badges(item, canStepFrames, m).map((badge) => (
            <span class="cv-badge">{badge}</span>
          ))}
        </p>
        {item.error && <p class="cv-error">{failureText(item.error, m)}</p>}
      </div>
      <p class="cv-size">
        {item.status === 'pending' && <span class="cv-working">{r.converting}</span>}
        {item.status === 'done' && (
          <>
            <span>
              {formatBytes(item.file.size, m.lang)} → <strong>{formatBytes(outputBytes, m.lang)}</strong>
            </span>
            <small>{sizeChange(item.file.size, outputBytes, m)}</small>
          </>
        )}
        {item.status === 'error' && <span class="cv-failed">{r.failed}</span>}
      </p>
      <div class="cv-actions">
        {single && (
          <a
            class="btn btn-primary"
            href={single.url}
            download={single.name}
            aria-label={say(m.lang, r.downloadName, { name: single.name })}
          >
            {r.download}
          </a>
        )}
        <button
          type="button"
          class="btn btn-icon"
          aria-label={say(m.lang, r.remove, { name: item.file.name })}
          onClick={(event) => {
            // Keep the keyboard where it was: on the neighbouring row's remove button, or back on "Choose files".
            const row = event.currentTarget.closest('li');
            const neighbour = (
              row?.nextElementSibling ?? row?.previousElementSibling
            )?.querySelector<HTMLButtonElement>(':scope > .cv-actions > .btn-icon');
            store.remove(item.id);
            (neighbour ?? fallbackFocus.current)?.focus();
          }}
        >
          <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
            <path d="M3 3l10 10M13 3L3 13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" />
          </svg>
        </button>
      </div>
      {frames.length > 0 && (
        <div class="cv-frames">
          <p class="cv-frames-head">
            <span>{say(m.lang, r.chosen, { chosen, total: frames.length, count: frames.length })}</span>
            <button
              type="button"
              class="btn btn-quiet"
              onClick={() => store.selectAll(item.id, chosen < frames.length)}
            >
              {chosen < frames.length ? r.all : r.none}
            </button>
          </p>
          <ul aria-label={say(m.lang, r.framesOf, { name: item.file.name })}>
            {frames.map((output, index) => (
              <li data-selected={output.selected ? '' : undefined}>
                <label>
                  <input
                    type="checkbox"
                    checked={output.selected}
                    aria-label={say(m.lang, r.frame, { n: index + 1 })}
                    onChange={() => store.toggle(item.id, index)}
                  />
                  <img src={output.url} alt="" loading="lazy" decoding="async" />
                </label>
                <a
                  href={output.url}
                  download={output.name}
                  aria-label={say(m.lang, r.downloadName, { name: output.name })}
                >
                  {String(index + 1).padStart(3, '0')}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </li>
  );
}
