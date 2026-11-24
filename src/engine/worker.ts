import { convert } from './convert';
import { failureOf } from './errors';
import { decoders } from './decode';
import type { JobReply, JobRequest } from './protocol';

const scope = self as unknown as {
  onmessage: ((event: MessageEvent<JobRequest>) => void) | null;
  postMessage(reply: JobReply): void;
};

scope.onmessage = async ({ data }) => {
  const { job, file, options } = data;
  try {
    for await (const event of convert(file, options, decoders)) scope.postMessage({ job, event });
    scope.postMessage({ job, done: true });
  } catch (error) {
    scope.postMessage({ job, error: failureOf(error) });
  }
};

scope.postMessage({ ready: true });
