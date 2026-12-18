"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { CornerDownRight } from "lucide-react";
import type RealtimeKitClient from "@cloudflare/realtimekit";
import { joinClass } from "@/lib/store";

// The video kit is large and browser-only, so both parts load only when someone joins.
const RtkMeeting = dynamic(() => import("@cloudflare/realtimekit-react-ui").then((kit) => kit.RtkMeeting), { ssr: false });

export default function Classroom({ id, title, startsAt, minutes }: { id: number; title: string; startsAt: string; minutes: number }) {
  const [room, setRoom] = useState<{ meeting: RealtimeKitClient; closes: number } | null>(null);
  const [joining, setJoining] = useState(false);
  const [error, setError] = useState("");
  const [when, setWhen] = useState("");
  // eslint-disable-next-line react-hooks/set-state-in-effect -- shown in the visitor's own time zone
  useEffect(() => setWhen(new Date(startsAt).toLocaleString("en-IN", { dateStyle: "long", timeStyle: "short" })), [startsAt]);

  useEffect(() => {
    if (!room) return;
    // Cloudflare bills by the minute and doesn't disconnect people itself, so a forgotten tab would keep counting.
    const end = setTimeout(() => setRoom(null), Math.max(0, room.closes - Date.now()));
    return () => {
      clearTimeout(end);
      void room.meeting.leave();
    };
  }, [room]);

  const join = async () => {
    setJoining(true);
    setError("");
    try {
      const { token, closes } = await joinClass(id);
      const meeting = await import("@cloudflare/realtimekit")
        .then((kit) => kit.default.init({ authToken: token, defaults: { audio: false, video: false } }))
        .catch((error) => {
          console.error("Classroom failed to open", error);
          throw new Error("The classroom could not open. Check your internet connection and try again.");
        });
      setRoom({ meeting, closes });
    } catch (err) {
      setError(err instanceof Error ? err.message : "The class could not be opened. Please try again.");
    } finally {
      setJoining(false);
    }
  };

  if (room)
    return (
      <div className="fixed inset-0 z-[100] bg-black text-left">
        <RtkMeeting mode="fill" meeting={room.meeting} showSetupScreen />
        <button onClick={() => setRoom(null)} className="absolute top-2 right-2 z-10 rounded-full bg-white/90 px-3 py-1.5 text-[14px] font-medium text-ink">
          Exit
        </button>
      </div>
    );
  return (
    <>
      <p className="font-hand text-[24px]">Live Class</p>
      <h1 className="text-[36px] font-bold md:text-[48px]">{title}</h1>
      <p className="mt-2 text-muted">
        {when} · {minutes} minutes
      </p>
      <button onClick={join} disabled={joining} className="mt-8 inline-flex items-center gap-2 rounded-[4px] bg-yellow px-6 py-3.5 font-medium disabled:opacity-60">
        <CornerDownRight className="size-4" /> {joining ? "Joining…" : "Join Class"}
      </button>
      {error && (
        <p role="alert" className="mt-6 rounded-[4px] bg-pink px-4 py-3 text-[15px]">
          {error}
        </p>
      )}
    </>
  );
}
