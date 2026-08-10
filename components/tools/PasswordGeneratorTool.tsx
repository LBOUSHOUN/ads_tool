"use client";

import { useMemo, useState } from "react";
import { CopyButton } from "@/components/CopyButton";

const sets = {
  uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  lowercase: "abcdefghijklmnopqrstuvwxyz",
  numbers: "0123456789",
  symbols: "!@#$%^&*()_+-=[]{}|;:,.<>?"
};

function randomIndex(max: number) {
  if (max <= 0) throw new Error("Character pool is empty.");
  const range = 0x100000000;
  const limit = range - (range % max);
  const value = new Uint32Array(1);
  do crypto.getRandomValues(value); while (value[0] >= limit);
  return value[0] % max;
}

function choose(pool: string) {
  return pool[randomIndex(pool.length)];
}

function secureShuffle(items: string[]) {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const swapIndex = randomIndex(index + 1);
    [result[index], result[swapIndex]] = [result[swapIndex], result[index]];
  }
  return result;
}

function generatePassword(length: number, activeSets: string[]) {
  const pool = activeSets.join("");
  const characters = activeSets.map(choose);
  while (characters.length < length) characters.push(choose(pool));
  return secureShuffle(characters).join("");
}

function entropyBits(length: number, poolSize: number) {
  return poolSize > 1 ? length * Math.log2(poolSize) : 0;
}

function strengthLabel(bits: number) {
  if (bits >= 100) return "Strong";
  if (bits >= 70) return "Good";
  if (bits >= 50) return "Basic";
  return "Weak";
}

export function PasswordGeneratorTool() {
  const [length, setLength] = useState(18);
  const [includeUppercase, setIncludeUppercase] = useState(true);
  const [includeLowercase, setIncludeLowercase] = useState(true);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(true);
  const [password, setPassword] = useState("");

  const selected = useMemo(() => {
    const active = [
      includeUppercase ? sets.uppercase : "",
      includeLowercase ? sets.lowercase : "",
      includeNumbers ? sets.numbers : "",
      includeSymbols ? sets.symbols : ""
    ].filter(Boolean);
    return { active, pool: active.join("") };
  }, [includeLowercase, includeNumbers, includeSymbols, includeUppercase]);

  function handleGenerate() {
    if (!selected.pool) {
      setPassword("");
      return;
    }
    setPassword(generatePassword(length, selected.active));
  }

  const estimatedBits = entropyBits(length, selected.pool.length);
  const strength = strengthLabel(estimatedBits);

  return (
    <section className="rounded-lg border border-[#dce5e0] bg-white p-5 shadow-soft">
      <label htmlFor="password-length" className="font-bold">Password length: {length}</label>
      <input id="password-length" type="range" min="8" max="64" value={length} onChange={(event) => { setLength(Number(event.target.value)); setPassword(""); }} className="mt-3 w-full" />

      <fieldset className="mt-5">
        <legend className="font-bold">Character options</legend>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {[
            ["Uppercase", includeUppercase, setIncludeUppercase],
            ["Lowercase", includeLowercase, setIncludeLowercase],
            ["Numbers", includeNumbers, setIncludeNumbers],
            ["Symbols", includeSymbols, setIncludeSymbols]
          ].map(([label, checked, setter]) => (
            <label key={label as string} className="flex items-center gap-3 rounded-lg border border-[#dce5e0] bg-[#f8faf9] p-3 font-bold">
              <input type="checkbox" checked={checked as boolean} onChange={(event) => { (setter as (value: boolean) => void)(event.target.checked); setPassword(""); }} />
              {label as string}
            </label>
          ))}
        </div>
      </fieldset>

      {!selected.pool ? <p role="alert" className="mt-4 rounded-md border border-[#f0c7a0] bg-[#fff8f0] p-3 text-sm font-semibold text-[#7a4212]">Select at least one character type.</p> : null}

      <div className="mt-5 flex flex-wrap gap-3">
        <button type="button" onClick={handleGenerate} disabled={!selected.pool} className="rounded-md bg-[#16705a] px-4 py-2 text-sm font-bold text-white hover:bg-[#0d4f42] disabled:cursor-not-allowed disabled:bg-[#8aa89f]">Generate password</button>
        <CopyButton value={password} label="Copy password" disabled={!password} />
      </div>

      <div className="mt-6 rounded-lg border border-[#dce5e0] bg-[#f8faf9] p-4">
        <h2 className="font-bold">Generated password</h2>
        <p className="mt-3 break-all rounded-md bg-white p-3 font-mono text-sm text-[#24342f]">{password || "Click generate to create a password."}</p>
        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm font-bold text-[#0d4f42]">
          <span>Strength: {password ? strength : "Not generated"}</span>
          <span>Estimated random-search space: ~{Math.round(estimatedBits)} bits</span>
        </div>
      </div>
      <p className="mt-4 text-sm leading-6 text-[#5e6f68]">Generation uses browser cryptography, guarantees at least one character from every selected set, and avoids simple modulo-biased character selection. Store the result in a password manager; the entropy estimate is guidance, not a security guarantee.</p>
    </section>
  );
}
