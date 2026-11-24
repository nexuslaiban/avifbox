import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { outputName } from '../engine/names';
import type { Failure } from '../engine/errors';
import { Pool, type JobRunner } from '../engine/pool';
import { probe } from '../engine/probe';
import type { ImageInfo } from '../engine/types';
import { failureText } from '../i18n/failure';
import { localPath } from '../i18n/languages';
import { parts, say } from '../i18n/say';
import { en, type UiMessages } from '../i18n/ui/en';
import { formatBytes } from './format';
import { Report } from './Report';
import { saveAs } from './save';
import { ConverterStore, defaultOptions, useStore, type Item } from './store';
import './converter.css';
import './viewer.css';

/** The colour primaries the viewer names (the code points of ITU-T H.273). */
const PRIMARIES = { 1: 'bt709', 9: 'bt2020', 11: 'dciP3', 12: 'displayP3' } as const;

const FORMATS: Record<ImageInfo['format'], string> = { avif: 'AVIF', webp: 'WebP', jpeg: 'JPEG', png: 'PNG' };

function colour(info: ImageInfo, { lang, viewer: v }: UiMessages): string {
  const key = PRIMARIES[(info.cicp?.primaries ?? 0) as keyof typeof PRIMARIES];
  const primaries = key ? v[key] : undefined;
  if (info.hdr) return say(lang, v.hdr, { hdr: info.hdr.toUpperCase(), primaries: primaries ?? 'BT.2020' });
  return primaries ?? v.unspecified;
}

/**
 * Shows one image at a time: the picture, what its container says, its frames. Nothing is uploaded.
 * `messages` are the page's language; an English page gives none, and the viewer carries the English ones.
 */
export default function Viewer({ messages: m = en }: { messages?: UiMessages }) {
  const v = m.viewer;
  const pool = useMemo(() => new Pool(), []);
  // The converter's own store, one file long. Its PNG job decodes the file once: the outputs are the
  // frame thumbnails and what "Save as PNG" hands over.
  const store = useMemo(() => new ConverterStore(pool, defaultOptions('png'), m), []);
  const { items, notice } = useStore(store);
  const [dragging, setDragging] = useState(false);
  const picker = useRef<HTMLInputElement>(null);

  const open = (file: File | undefined) => {
    if (!file) return;
    store.clear();
    store.add([file]);
  };

  return (
    <div class="vw">
      <div
        class="cv-drop"
        data-testid="viewer-drop"
        data-dragging={dragging ? '' : undefined}
        onDragOver={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(event) => {
          event.preventDefault();
          setDragging(false);
          open(event.dataTransfer?.files[0]);
        }}
      >
        <p class="cv-drop-title">{v.drop}</p>
        <p class="cv-drop-actions">
          <button type="button" class="btn btn-primary" onClick={() => picker.current?.click()}>
            {v.choose}
          </button>
        </p>
        <input
          ref={picker}
          type="file"
          hidden
          accept=".avif,image/avif"
          onChange={(event) => {
            open(event.currentTarget.files?.[0]);
            event.currentTarget.value = '';
          }}
        />
        <ul class="cv-facts">
          <li>{v.opened}</li>
          <li>{v.neverUploaded}</li>
        </ul>
      </div>

      {/* Always present, so screen readers announce the result when it appears. */}
      <div aria-live="polite">
        {notice && <p class="cv-notice">{notice}</p>}
        {/* Keyed by file: everything known about the last one goes when the next one is opened. */}
        {items.map((item) => (
          <Opened key={item.id} item={item} runner={pool} m={m} />
        ))}
      </div>
    </div>
  );
}

/** The open file: on the stage, described, and ready to save. Lives exactly as long as the file is open. */
function Opened({ item, runner, m }: { item: Item; runner: JobRunner; m: UiMessages }) {
  const { file, detail, outputs } = item;
  const v = m.viewer;
  /** What the container says: undefined until it has been read, null if this is not an image. */
  const [info, setInfo] = useState<ImageInfo | null>();
  /** Natural size of the picture on the stage. */
  const [size, setSize] = useState<{ width: number; height: number }>();
  /** The browser could not draw the file itself. */
  const [undrawable, setUndrawable] = useState(false);
  /** The frame on the stage, or null while the file is shown as it is. */
  const [chosen, setChosen] = useState<number | null>(null);
  /** A "Save as JPG" job is running, and why the last one failed. */
  const [saving, setSaving] = useState(false);
  const [problem, setProblem] = useState<Failure | null>(null);
  const jpgJob = useRef<number | null>(null);

  // The file as it is, for the browser to draw: it plays an animation and renders HDR its own way.
  const original = useMemo(() => URL.createObjectURL(file), [file]);
  useEffect(() => () => URL.revokeObjectURL(original), [original]);

  useEffect(() => {
    // Read here as well as by the converter, which only reports after decoding: the facts should not wait for that.
    void file.arrayBuffer().then(
      (buffer) => setInfo(probe(new Uint8Array(buffer))),
      () => setInfo(null),
    );
    return () => {
      if (jpgJob.current !== null) runner.cancel(jpgJob.current);
    };
  }, []);

  const frameCount = detail?.frameCount ?? 1;
  const failure = item.status === 'error' ? item.error : null;
  // What the buttons save: the chosen frame, else the first one — which for a still is the picture.
  const target = outputs.at(chosen ?? 0);
  // Shown as it is until a frame is chosen. If the browser cannot draw the file, the decoded picture stands in.
  const src = chosen !== null ? outputs.at(chosen)?.url : undrawable ? outputs.at(0)?.url : original;
  const alt =
    chosen !== null
      ? say(m.lang, v.frameOf, { n: chosen + 1, name: file.name })
      : say(m.lang, v.preview, { name: file.name });

  const saveJpg = () => {
    if (!target) return;
    const { frame } = target;
    const name = outputName(item.base, 'jpg', frame === null ? undefined : { frame, of: frameCount });
    const finish = (error: Failure | null) => {
      jpgJob.current = null;
      setSaving(false);
      setProblem(error);
    };
    setSaving(true);
    setProblem(null);
    const job = runner.submit(file, defaultOptions('jpg'), {
      onEvent(event) {
        if (event.type !== 'output' || event.output.frame !== frame) return;
        saveAs(event.output.blob, name);
        // Nothing after this is wanted: in an animation, that is every later frame.
        runner.cancel(job);
        finish(null);
      },
      onDone: () => finish(null),
      onError: finish,
    });
    jpgJob.current = job;
  };

  const facts: [string, string][] = [
    [v.file, file.name],
    [v.size, formatBytes(file.size, m.lang)],
  ];
  if (info) facts.push([v.format, FORMATS[info.format]]);
  if (size) facts.push([v.dimensions, say(m.lang, v.pixels, size)]);
  if (info)
    facts.push(
      [v.depth, say(m.lang, v.bits, { depth: info.bitDepth })],
      [v.colour, colour(info, m)],
      [v.animated, info.animated ? v.yes : v.no],
    );
  if (frameCount > 1) facts.push([v.frames, String(frameCount)]);

  return (
    <div class="vw-result">
      <figure class="vw-stage">
        {/* A failed decode wins over the picture: Chrome "loads" a truncated AVIF without an error and draws nothing. */}
        {src && !failure ? (
          <img
            src={src}
            alt={alt}
            onLoad={(event) =>
              setSize({ width: event.currentTarget.naturalWidth, height: event.currentTarget.naturalHeight })
            }
            onError={() => setUndrawable(true)}
          />
        ) : (
          <p class="vw-status">{failure ? failureText(failure, m) : v.decoding}</p>
        )}
      </figure>
      <div class="vw-facts">
        <dl>
          {facts.map(([label, value]) => (
            <>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </>
          ))}
        </dl>
        {failure && <Report errors={[failure]} messages={m} />}
        {!failure && (
          <>
            <p class="vw-save">
              <button
                type="button"
                class="btn btn-primary"
                disabled={!target}
                onClick={() => target && saveAs(target.blob, target.name)}
              >
                {v.savePng}
              </button>
              <button type="button" class="btn" disabled={!target || saving} onClick={saveJpg}>
                {v.saveJpg}
              </button>
            </p>
            {problem && <p class="cv-error">{failureText(problem, m)}</p>}
            {frameCount > 1 && (
              <p class="cv-note">{say(m.lang, v.savesFrame, { n: (chosen ?? 0) + 1, count: frameCount })}</p>
            )}
            {info?.animated && detail && frameCount === 1 && <p class="cv-note">{v.firstOnly}</p>}
            {detail?.toneMapped && <p class="cv-note">{v.toneMapped}</p>}
            <p class="cv-note">
              {parts(m.lang, v.onward, {
                png: <a href={localPath(m.lang, '/avif-to-png')}>{v.toPng}</a>,
                jpg: <a href={localPath(m.lang, '/avif-to-jpg')}>{v.toJpg}</a>,
              })}
            </p>
          </>
        )}
      </div>
      {frameCount > 1 && (
        // aria-live off: thumbnails arrive one by one, and reading each out would drown the rest.
        <div class="vw-frames" aria-live="off">
          <p class="vw-frames-head">
            <span>{say(m.lang, v.frameCount, { count: frameCount })}</span>
            <button type="button" class="btn btn-quiet" aria-pressed={chosen === null} onClick={() => setChosen(null)}>
              {v.play}
            </button>
          </p>
          <ul aria-label={say(m.lang, m.row.framesOf, { name: file.name })}>
            {outputs.map((output, index) => (
              <li>
                <button type="button" aria-pressed={chosen === index} onClick={() => setChosen(index)}>
                  <img src={output.url} alt="" loading="lazy" decoding="async" />
                  <span>
                    {/* Only the number shows; the words around it are for assistive technology. */}
                    {parts(m.lang, m.row.frame, { n: <>{index + 1}</> }).map((piece) =>
                      typeof piece === 'string' ? <span class="sr-only">{piece}</span> : piece,
                    )}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
