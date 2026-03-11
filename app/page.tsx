"use client";

import { useState } from "react";
import Image from "next/image";

function maskPhone(rawDigits: string): string {
  // rawDigits are already stripped of non-digits, does NOT include the "55" prefix
  const n = ("55" + rawDigits).slice(0, 13);

  if (n.length <= 2) return n.length === 0 ? "" : "+55";
  if (n.length <= 4) return `+55 (${n.slice(2)}`;
  if (n.length <= 5) return `+55 (${n.slice(2, 4)}) ${n.slice(4)}`;
  if (n.length <= 9) return `+55 (${n.slice(2, 4)}) ${n.slice(4, 5)} ${n.slice(5)}`;
  return `+55 (${n.slice(2, 4)}) ${n.slice(4, 5)} ${n.slice(5, 9)}-${n.slice(9)}`;
}

function extractDigits(masked: string): string {
  return masked.replace(/\D/g, "");
}

export default function Home() {
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [link, setLink] = useState("");
  const [copied, setCopied] = useState(false);

  const digits = extractDigits(phone);
  const isComplete = digits.length === 13;

  function handlePhoneChange(e: React.ChangeEvent<HTMLInputElement>) {
    const raw = e.target.value;
    // Strip all non-digits, remove leading "55" prefix so maskPhone can re-add it
    let rawDigits = raw.replace(/\D/g, "");
    if (rawDigits.startsWith("55")) rawDigits = rawDigits.slice(2);
    setPhone(maskPhone(rawDigits));
  }

  function handleGenerate() {
    const generated = message
      ? `https://wa.me/${digits}?text=${encodeURIComponent(message)}`
      : `https://wa.me/${digits}`;
    setLink(generated);
  }

  async function handleCopy() {
    await navigator.clipboard.writeText(link);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 dark:bg-zinc-950 px-4">
      <main className="w-full max-w-md rounded-2xl bg-white dark:bg-zinc-900 shadow-sm border border-zinc-200 dark:border-zinc-800 p-8 flex flex-col gap-6">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-3">
            <Image
              src="/logo.png"
              alt="WhatsApp"
              width={40}
              height={40}
              className="rounded-lg"
            />
            <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
              Link para WhatsApp
            </h1>
          </div>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Gere um link direto para uma conversa no WhatsApp.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="phone"
              className="text-sm font-medium text-zinc-700 dark:text-zinc-300"
            >
              Número de telefone <span className="text-red-500">*</span>
            </label>
            <input
              id="phone"
              type="tel"
              placeholder="+55 (11) 9 9999-9999"
              value={phone}
              onChange={handlePhoneChange}
              className="rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 px-3 py-2.5 text-zinc-900 dark:text-zinc-50 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 text-sm outline-none focus:ring-2 focus:ring-[#25D366] focus:border-transparent transition"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="message"
              className="text-sm font-medium text-zinc-700 dark:text-zinc-300"
            >
              Mensagem{" "}
              <span className="text-zinc-400 dark:text-zinc-500 font-normal">
                (opcional)
              </span>
            </label>
            <textarea
              id="message"
              placeholder="Olá! Gostaria de mais informações..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={3}
              className="rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 px-3 py-2.5 text-zinc-900 dark:text-zinc-50 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 text-sm outline-none focus:ring-2 focus:ring-[#25D366] focus:border-transparent transition resize-none"
            />
          </div>

          <button
            onClick={handleGenerate}
            disabled={!isComplete}
            className="rounded-lg px-4 py-2.5 text-sm font-medium text-white transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            style={{ backgroundColor: "#25D366" }}
            onMouseEnter={(e) => {
              if (isComplete)
                (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                  "#1da851";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                "#25D366";
            }}
          >
            Gerar link
          </button>
        </div>

        {link && (
          <div className="flex flex-col gap-2 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800/50 p-4">
            <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wide">
              Link gerado
            </p>
            <p className="text-sm text-zinc-800 dark:text-zinc-200 break-all font-mono">
              {link}
            </p>
            <button
              onClick={handleCopy}
              className="mt-1 self-start rounded-md border border-zinc-300 dark:border-zinc-600 px-3 py-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-700 transition-colors"
            >
              {copied ? "Copiado!" : "Copiar"}
            </button>
          </div>
        )}
      </main>
      <footer className="absolute bottom-6 text-center text-xs text-zinc-400 dark:text-zinc-500">
        Conheça o desenvolvedor:{" "}
        <a
          href="https://www.linkedin.com/in/douglasjtds/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors font-medium"
        >
          @douglasjtds
        </a>
      </footer>
    </div>
  );
}
