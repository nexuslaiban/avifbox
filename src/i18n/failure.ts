import type { Failure } from '../engine/errors';
import { say } from './say';
import { en, type UiMessages } from './ui/en';

/** What a failure says, in the language of `messages`; in English when none are given. */
export function failureText(failure: Failure, messages: UiMessages = en): string {
  return say(messages.lang, messages.failures[failure.code], failure.values);
}
