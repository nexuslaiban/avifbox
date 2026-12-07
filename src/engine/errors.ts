/**
 * What went wrong, as a code and the numbers the message needs. The words belong to the reader's
 * language, so they are chosen where the failure is shown (`src/i18n/failure.ts`), not here.
 */
export type Failure =
  | {
      code:
        | 'unsupported'
        | 'undecodable'
        | 'memory'
        | 'crashed'
        | 'notLoaded'
        | 'encoderNotLoaded'
        | 'webpEncoderNotLoaded';
      values?: never;
    }
  | { code: 'avifNotEncoded' | 'webpNotEncoded' | 'jpgTooLarge'; values: { width: number; height: number } };

/** An error that names a failure the person converting the file is told about. */
export class ConvertError extends Error {
  readonly failure: Failure;

  constructor(failure: Failure) {
    super(failure.code);
    this.failure = failure;
  }
}

/** The failure a conversion that threw `error` reports. */
export function failureOf(error: unknown): Failure {
  if (error instanceof ConvertError) return error.failure;
  if (error instanceof RangeError) return { code: 'memory' };
  return { code: 'undecodable' };
}
