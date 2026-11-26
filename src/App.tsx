/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {ArrowUpRight} from 'lucide-react';
import {useState} from 'react';
import examBackdrop from './assets/images/tn_student_exam_backdrop_1795682956773.jpg';
import {DriveLogo} from './components/DriveLogo';

const LOGO_FILE_ID = '1o1FtjdOxFel6Fx1_v50_kC830BFdxXD4';
const EXAM_PORTAL_URL =
  'https://script.google.com/macros/s/AKfycbx_JodCjIVJIaE-QLv9La4qL56QXy8zKCME8CnvwLhM5CsZidfE-a3cJKfNh5hvjgFo/exec';
const EXAM_BACKGROUND_SRC = examBackdrop;

export default function App() {
  const [bgFailed, setBgFailed] = useState(false);

  return (
    <main className="relative isolate flex min-h-dvh w-full items-center justify-center overflow-hidden bg-slate-950 px-4 py-12 sm:px-6 lg:px-8">
      {/* Full-bleed Tamil Nadu student examination background */}
      {!bgFailed ? (
        <img
          src={EXAM_BACKGROUND_SRC}
          alt="Tamil Nadu Class 8 students attentively taking their examination in a sunlit examination hall"
          referrerPolicy="no-referrer"
          onError={() => setBgFailed(true)}
          className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
        />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-20 bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900"
        />
      )}

      {/* Measured contrast scrim so the Tamil Nadu exam scene stays clear while foreground elements remain highly legible */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-b from-slate-950/58 via-slate-950/64 to-slate-950/78"
      />

      {/* Centered focal container: Logo + District Name + Heading + Bilingual Exam Button */}
      <div className="mx-auto flex w-full max-w-4xl flex-col items-center text-center">
        <div className="mb-6 sm:mb-7">
          <DriveLogo fileId={LOGO_FILE_ID} />
        </div>

        <p className="mb-2.5 font-[family-name:var(--font-display)] text-lg font-semibold tracking-wide text-amber-300 drop-shadow-sm sm:text-2xl">
          Thoothukudi District
        </p>

        <h1 className="max-w-3xl font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-white text-balance drop-shadow-sm sm:text-5xl lg:text-6xl leading-[1.12]">
          State-Level Achievement Survey 2026 – Class 8
        </h1>

        <div className="mt-8 sm:mt-10">
          <a
            href={EXAM_PORTAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-xl bg-amber-500 px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-xl transition-all duration-150 ease-out hover:-translate-y-0.5 hover:bg-amber-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300 whitespace-nowrap shrink-0 sm:px-8 sm:text-lg"
          >
            <span>Start Exam / தேர்வைத் தொடங்க</span>
            <ArrowUpRight className="h-5 w-5 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>
    </main>
  );
}
