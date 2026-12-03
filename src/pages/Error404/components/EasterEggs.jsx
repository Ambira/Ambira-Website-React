import { useEffect, useRef, useState } from 'react';
import { sfx } from '../game/utils/audio';

const FAKE_COMMITS = [
  'a3f9c12 fix: fix the fix for the previous fix',
  '9b12e01 chore: it works on my machine',
  '2f8a7d4 fix: remove console.log (there were 47)',
  '77cc001 feat: add bug (unintentional)',
  '0decaf1 fix: bug from 77cc001',
  '11deadf docs: update README (still lying)',
];

const JOKES = [
  "Why do programmers prefer dark mode? Because light attracts bugs.",
  "There are 10 kinds of people: those who understand binary, and those who don't.",
  "A CSS wizard walks into a bar. The bar is now centered.",
  "It's not a bug, it's an undocumented feature of the Lost Website.",
  "!false — it's funny because it's true.",
];

const LOG_LINES = [
  '[WARN] portal.js:404 — reality desync detected',
  '[INFO] recovery-protocol: 3 fragments pending',
  '[ERROR] ghost.js — entity ignored collision on purpose',
  '[DEBUG] player.dash() called 402 times this session',
  '[INFO] floppy_disk.img mounted (1.44MB of pure nostalgia)',
];

export default function EasterEggs() {
  const [open, setOpen] = useState(false);
  const [history, setHistory] = useState([
    'LOST WEBSITE DEV CONSOLE v0.4.04',
    "type 'help' for a list of things that won't help.",
  ]);
  const [input, setInput] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (e.key === '`') {
        setOpen((o) => !o);
        sfx.ui();
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  if (!open) return null;

  const runCommand = (cmd) => {
    const trimmed = cmd.trim().toLowerCase();
    let output;
    if (trimmed === 'sudo fix404') {
      output = 'Permission denied.';
    } else if (trimmed === 'help') {
      output = 'available commands are a lie. try: sudo fix404, git log, cat joke.txt, ls, whoami';
    } else if (trimmed === 'git log') {
      output = FAKE_COMMITS.join('\n');
    } else if (trimmed === 'cat joke.txt') {
      output = JOKES[Math.floor(Math.random() * JOKES.length)];
    } else if (trimmed === 'ls') {
      output = 'floppy_disk.img  pixel_cat.png  keyboard_of_destiny.cfg  404.log';
    } else if (trimmed === 'whoami') {
      output = 'a very lost visitor';
    } else if (trimmed === 'cat 404.log') {
      output = LOG_LINES.join('\n');
    } else if (trimmed === 'meow' || trimmed === 'cat pixel_cat.png') {
      output = '🐱 a pixel cat blinks at you. +0 stats, +10 morale.';
    } else if (trimmed.length === 0) {
      output = '';
    } else {
      output = `command not found: ${trimmed}`;
    }
    return output;
  };

  const submit = (e) => {
    e.preventDefault();
    const out = runCommand(input);
    setHistory((h) => [...h, `> ${input}`, ...(out ? [out] : [])]);
    setInput('');
  };

  return (
    <div className="e404-dev-console">
      <div className="e404-dev-console-header">
        developer room (press ` to close)
      </div>
      <div className="e404-dev-console-body">
        {history.map((line, i) => (
          <pre key={i} className="e404-dev-console-line">
            {line}
          </pre>
        ))}
      </div>
      <form onSubmit={submit}>
        <input
          ref={inputRef}
          className="e404-dev-console-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="type a command..."
          autoComplete="off"
          spellCheck={false}
        />
      </form>
    </div>
  );
}
