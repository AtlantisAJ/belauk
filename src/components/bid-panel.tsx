"use client";

import { useEffect, useMemo, useState } from "react";
import { Countdown } from "@/components/countdown";
import { formatByn } from "@/lib/format";
import { type Lot } from "@/lib/lots";
import { getBidState, saveBidState, type StoredBidState } from "@/lib/storage";

function buildInitial(lot: Lot): StoredBidState {
  return {
    currentBid: lot.currentBid,
    bidsCount: lot.bidsCount,
    history: lot.bids.map((bid) => ({
      amount: bid.amount,
      bidder: bid.bidder,
      at: bid.at,
    })),
  };
}

export function BidPanel({ lot }: { lot: Lot }) {
  const status = lot.status;
  const [state, setState] = useState<StoredBidState>(() => buildInitial(lot));
  const [amount, setAmount] = useState(lot.currentBid + lot.bidStep);
  const [message, setMessage] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const stored = getBidState(lot.slug);
    const next = stored ?? buildInitial(lot);
    setState(next);
    setAmount(next.currentBid + lot.bidStep);
  }, [lot]);

  const canBid = status === "live" || status === "ending";
  const minBid = state.currentBid + lot.bidStep;

  const sortedHistory = useMemo(
    () => [...state.history].sort((a, b) => b.amount - a.amount).slice(0, 6),
    [state.history],
  );

  function placeBid() {
    setMessage(null);
    if (!canBid) {
      setMessage("Сейчас ставки недоступны.");
      return;
    }
    if (amount < minBid) {
      setMessage(`Минимальная ставка — ${formatByn(minBid)}`);
      return;
    }

    setBusy(true);
    window.setTimeout(() => {
      const next: StoredBidState = {
        currentBid: amount,
        bidsCount: state.bidsCount + 1,
        myMaxBid: Math.max(state.myMaxBid ?? 0, amount),
        history: [
          {
            amount,
            bidder: "Вы",
            at: new Date().toISOString(),
          },
          ...state.history,
        ],
      };
      saveBidState(lot.slug, next);
      setState(next);
      setAmount(amount + lot.bidStep);
      setMessage("Ставка принята. В демо она хранится только в вашем браузере.");
      setBusy(false);
    }, 350);
  }

  return (
    <aside className="surface sticky top-[calc(var(--header)+1rem)] space-y-5 rounded-[1.5rem] p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.16em] text-[color:var(--muted)]">
            Текущая ставка
          </p>
          <p className="display mt-1 text-4xl text-[color:var(--brand)]">
            {formatByn(state.currentBid)}
          </p>
        </div>
        <div className="rounded-full bg-[color:var(--brand)]/8 px-3 py-1 text-xs text-[color:var(--brand)]">
          {state.bidsCount} ставок
        </div>
      </div>

      <div>
        <p className="mb-2 text-xs uppercase tracking-[0.16em] text-[color:var(--muted)]">
          До завершения
        </p>
        <Countdown endsAt={lot.endsAt} />
      </div>

      <div className="grid gap-3 rounded-2xl border border-[color:var(--line)] bg-[color:var(--bg-soft)] p-4 text-sm">
        <div className="flex justify-between gap-3">
          <span className="text-[color:var(--muted)]">Лот №</span>
          <span className="font-medium">{lot.lotNumber}</span>
        </div>
        <div className="flex justify-between gap-3">
          <span className="text-[color:var(--muted)]">Шаг ставки</span>
          <span className="font-medium">{formatByn(lot.bidStep)}</span>
        </div>
        <div className="flex justify-between gap-3">
          <span className="text-[color:var(--muted)]">Площадка</span>
          <span className="font-medium">{lot.location}</span>
        </div>
        {state.myMaxBid ? (
          <div className="flex justify-between gap-3">
            <span className="text-[color:var(--muted)]">Ваша макс.</span>
            <span className="font-medium text-[color:var(--ok)]">{formatByn(state.myMaxBid)}</span>
          </div>
        ) : null}
      </div>

      <label className="block space-y-2">
        <span className="text-sm text-[color:var(--ink-soft)]">Ваша ставка</span>
        <div className="flex gap-2">
          <input
            type="number"
            min={minBid}
            step={lot.bidStep}
            value={amount}
            disabled={!canBid}
            onChange={(event) => setAmount(Number(event.target.value))}
            className="w-full rounded-2xl border border-[color:var(--line)] bg-white px-4 py-3 outline-none ring-[color:var(--accent)] focus:ring-2"
          />
          <button
            type="button"
            disabled={!canBid}
            onClick={() => setAmount(minBid)}
            className="rounded-2xl border border-[color:var(--line)] px-3 text-sm text-[color:var(--muted)] hover:bg-black/5 disabled:opacity-40"
          >
            min
          </button>
        </div>
      </label>

      <button
        type="button"
        disabled={!canBid || busy}
        onClick={placeBid}
        className="w-full rounded-2xl bg-[color:var(--accent)] px-4 py-3.5 text-base font-semibold text-[color:var(--brand)] transition hover:bg-[color:var(--accent-strong)] hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
      >
        {busy ? "Отправляем…" : "Сделать ставку"}
      </button>

      {message ? (
        <p className="rounded-xl bg-[color:var(--brand)]/8 px-3 py-2 text-sm text-[color:var(--brand)]">
          {message}
        </p>
      ) : (
        <p className="text-xs leading-relaxed text-[color:var(--muted)]">
          Итоговая цена = ставка + сбор аукциона. В этой копии ставки локальные — для демо UX.
        </p>
      )}

      <div>
        <p className="mb-3 text-xs uppercase tracking-[0.16em] text-[color:var(--muted)]">
          Последние ставки
        </p>
        <ul className="space-y-2">
          {sortedHistory.length === 0 ? (
            <li className="text-sm text-[color:var(--muted)]">Ставок ещё нет</li>
          ) : (
            sortedHistory.map((bid, index) => (
              <li
                key={`${bid.amount}-${bid.at}-${index}`}
                className="flex items-center justify-between rounded-xl border border-[color:var(--line)] bg-white/70 px-3 py-2 text-sm"
              >
                <span className={bid.bidder === "Вы" ? "font-medium text-[color:var(--ok)]" : ""}>
                  {bid.bidder}
                </span>
                <span className="tabular-nums font-medium">{formatByn(bid.amount)}</span>
              </li>
            ))
          )}
        </ul>
      </div>
    </aside>
  );
}
