"use client";

import { useState } from "react";
import {
  BellIcon,
  ChatBubbleLeftRightIcon,
  ChevronRightIcon,
  ClockIcon,
  HashtagIcon,
  HomeIcon,
  MicrophoneIcon,
  PlusIcon,
  SpeakerWaveIcon,
  UsersIcon,
} from "@heroicons/react/24/outline";

const rooms = [
  { title: "Solana Builders Live", topic: "Ship faster with the community", people: "1.2k", color: "from-violet-500 to-fuchsia-500" },
  { title: "DeFi Roundtable", topic: "Markets, protocols & what's next", people: "486", color: "from-cyan-500 to-blue-500" },
  { title: "New to Solana?", topic: "Ask anything — no question too small", people: "209", color: "from-emerald-400 to-teal-500" },
];

const posts = [
  {
    initials: "MR",
    name: "Maya Rivera",
    handle: "@mayabuilds",
    time: "12 min ago",
    tag: "Show & tell",
    text: "Just shipped the first version of our on-chain creator dashboard. Huge thanks to everyone who gave feedback in last week's builders call!",
    replies: "48",
    likes: "326",
    tint: "bg-orange-400",
  },
  {
    initials: "JK",
    name: "Jay Kim",
    handle: "@jayk",
    time: "38 min ago",
    tag: "Discussion",
    text: "What are you building this weekend? Drop a link and tell us what kind of feedback would help most. Let's make it a good one.",
    replies: "32",
    likes: "184",
    tint: "bg-sky-500",
  },
  {
    initials: "AL",
    name: "Alex Lee",
    handle: "@alexonchain",
    time: "1 hr ago",
    tag: "Resources",
    text: "I put together a practical guide to getting your first Solana program deployed. Includes the gotchas I wish someone had told me about.",
    replies: "19",
    likes: "142",
    tint: "bg-emerald-500",
  },
];

export default function CommunityPage() {
  const [isFollowing, setIsFollowing] = useState(false);
  const [joinedRoom, setJoinedRoom] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState("For you");

  return (
    <main className="community-shell min-h-screen px-4 pb-12 text-slate-100 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 flex items-center gap-2 rounded-xl border border-violet-400/20 bg-violet-400/[0.07] px-4 py-3 text-sm text-violet-100">
          <span className="rounded-full bg-violet-300/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest text-violet-200">Preview</span>
          Community activity and live rooms are sample data. Calls and subscriptions are not connected to a backend.
        </div>

        <div className="grid gap-8 lg:grid-cols-[230px_minmax(0,1fr)_310px]">
          <aside className="hidden lg:block">
            <div className="sticky top-6 space-y-8">
              <nav aria-label="Community navigation" className="space-y-1">
                <SideLink icon={<HomeIcon />} label="Home" active />
                <SideLink icon={<HashtagIcon />} label="Channels" />
                <SideLink icon={<SpeakerWaveIcon />} label="Live calls" />
                <SideLink icon={<BellIcon />} label="Notifications" />
              </nav>
              <div>
                <div className="mb-3 flex items-center justify-between px-3">
                  <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">Your channels</h2>
                  <button aria-label="Add channel" className="rounded-lg p-1 text-slate-400 hover:bg-white/10 hover:text-white">
                    <PlusIcon className="h-4 w-4" />
                  </button>
                </div>
                <div className="space-y-1">
                  <ChannelLink name="builders" count="24" active />
                  <ChannelLink name="defi" count="8" />
                  <ChannelLink name="design-feedback" count="3" />
                  <ChannelLink name="introductions" />
                </div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-4">
                <p className="text-sm font-semibold text-white">Make something together.</p>
                <p className="mt-1 text-xs leading-5 text-slate-400">Find your people, share what you&apos;re building, and learn out loud.</p>
                <div className="mt-4 flex items-center -space-x-2">
                  {["bg-orange-400", "bg-sky-500", "bg-violet-500", "bg-emerald-500"].map((color, index) => (
                    <span key={index} className={`h-7 w-7 rounded-full border-2 border-[#111319] ${color}`} />
                  ))}
                  <span className="pl-4 text-xs text-slate-400">4M+ members</span>
                </div>
              </div>
            </div>
          </aside>

          <section className="min-w-0">
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#17141f] p-6 sm:p-8">
              <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full bg-violet-600/20 blur-3xl" />
              <div className="relative">
                <div className="flex flex-wrap items-start justify-between gap-5">
                  <div className="flex items-center gap-4">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 via-fuchsia-500 to-orange-400 text-2xl font-black text-white shadow-lg shadow-violet-900/30">
                      S
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.18em] text-violet-300">Community</p>
                      <h1 className="mt-1 text-2xl font-bold tracking-tight text-white sm:text-3xl">Solana Builders</h1>
                      <p className="mt-1 text-sm text-slate-400">A place to learn, build, and grow together.</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      onClick={() => setIsFollowing((following) => !following)}
                      className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${isFollowing ? "border border-white/20 bg-white/5 text-white hover:bg-white/10" : "bg-white text-slate-950 hover:bg-violet-100"}`}
                    >
                      {isFollowing ? "Following" : "Join community"}
                    </button>
                    <a
                      href="https://t.me/lukmanowen"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-400/10 px-5 py-2.5 text-sm font-semibold text-sky-100 transition hover:bg-sky-400/20"
                    >
                      <ChatBubbleLeftRightIcon className="h-4 w-4" />
                      Investors on Telegram
                    </a>
                  </div>
                </div>
                <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/10 pt-5 text-sm">
                  <span className="flex items-center gap-2 text-white"><UsersIcon className="h-4 w-4 text-violet-300" /><strong>4.2M</strong><span className="text-slate-400">members</span></span>
                  <span className="flex items-center gap-2 text-white"><span className="h-2 w-2 rounded-full bg-emerald-400" /><strong>18.6k</strong><span className="text-slate-400">online now</span></span>
                  <span className="flex items-center gap-2 text-white"><MicrophoneIcon className="h-4 w-4 text-violet-300" /><strong>3</strong><span className="text-slate-400">live rooms</span></span>
                </div>
              </div>
            </div>

            <div className="mt-7 flex items-center gap-6 border-b border-white/10">
              {["For you", "Following", "Latest"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`border-b-2 px-1 pb-3 text-sm font-semibold transition ${activeTab === tab ? "border-violet-400 text-white" : "border-transparent text-slate-500 hover:text-slate-200"}`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <button className="mt-5 flex w-full items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.035] p-4 text-left transition hover:border-white/20 hover:bg-white/[0.06]">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-violet-500/20 text-sm font-bold text-violet-200">You</span>
              <span className="flex-1 text-sm text-slate-500">Share an idea, ask a question, or celebrate a win...</span>
              <span className="hidden rounded-full bg-violet-500 px-4 py-2 text-xs font-bold text-white sm:inline-flex">Create post</span>
            </button>

            <div className="mt-4 space-y-3">
              {posts.map((post) => (
                <article key={post.handle} className="rounded-2xl border border-white/10 bg-white/[0.025] p-5 transition hover:border-white/[0.16]">
                  <div className="flex items-start gap-3">
                    <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white ${post.tint}`}>{post.initials}</span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
                        <span className="font-semibold text-white">{post.name}</span>
                        <span className="text-slate-500">{post.handle}</span>
                        <span className="text-slate-600">·</span>
                        <span className="text-slate-500">{post.time}</span>
                      </div>
                      <span className="mt-2 inline-flex rounded-full bg-violet-400/10 px-2.5 py-1 text-[11px] font-medium text-violet-200">{post.tag}</span>
                      <p className="mt-3 text-sm leading-6 text-slate-300">{post.text}</p>
                      <div className="mt-4 flex items-center gap-6 text-xs text-slate-500">
                        <span className="flex items-center gap-1.5"><ChatBubbleLeftRightIcon className="h-4 w-4" />{post.replies} replies</span>
                        <span>♡ &nbsp;{post.likes}</span>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <aside className="space-y-6">
            <section>
              <div className="mb-3 flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-rose-300">Happening now</p>
                  <h2 className="mt-1 text-lg font-bold text-white">Live calls</h2>
                </div>
                <button className="flex items-center gap-1 text-xs font-semibold text-slate-400 transition hover:text-white">All rooms <ChevronRightIcon className="h-4 w-4" /></button>
              </div>
              <div className="space-y-3">
                {rooms.map((room) => {
                  const isJoined = joinedRoom === room.title;
                  return (
                    <article key={room.title} className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.035]">
                      <div className={`h-1 bg-gradient-to-r ${room.color}`} />
                      <div className="p-4">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <h3 className="text-sm font-semibold text-white">{room.title}</h3>
                            <p className="mt-1 text-xs leading-5 text-slate-400">{room.topic}</p>
                          </div>
                          <span className="flex shrink-0 items-center gap-1.5 rounded-full bg-rose-500/10 px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-rose-300">
                            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-rose-400" />Live
                          </span>
                        </div>
                        <div className="mt-4 flex items-center justify-between border-t border-white/[0.08] pt-3">
                          <span className="flex items-center gap-1.5 text-xs text-slate-400"><UsersIcon className="h-4 w-4" />{room.people} listening</span>
                          <button
                            onClick={() => setJoinedRoom(isJoined ? null : room.title)}
                            className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition ${isJoined ? "bg-rose-500/15 text-rose-200 hover:bg-rose-500/25" : "bg-white/10 text-white hover:bg-violet-500"}`}
                          >
                            {isJoined ? <><span className="h-1.5 w-1.5 rounded-full bg-rose-300" />Leave</> : <><MicrophoneIcon className="h-3.5 w-3.5" />Join</>}
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>

            <section className="rounded-2xl border border-white/10 bg-white/[0.035] p-4">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-white">Upcoming</h2>
                <ClockIcon className="h-4 w-4 text-slate-500" />
              </div>
              <div className="mt-4 flex gap-3">
                <div className="flex h-11 w-11 shrink-0 flex-col items-center justify-center rounded-xl bg-violet-500/15 text-violet-200">
                  <span className="text-[9px] font-bold uppercase">Jan</span><span className="text-base font-bold leading-none">03</span>
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-white">Build Night: Demo & feedback</p>
                  <p className="mt-1 text-xs text-slate-400">Jan 03 · 5:00 PM UTC</p>
                  <p className="mt-1 text-[11px] text-slate-500">Hosted by Solana Builders</p>
                </div>
              </div>
              <button className="mt-4 w-full rounded-xl border border-white/10 py-2 text-xs font-semibold text-slate-300 transition hover:border-white/25 hover:bg-white/5">View event details</button>
            </section>

            <p className="px-1 text-[11px] leading-5 text-slate-600">Built for a global community. Production scale requires a real-time media provider, persistent storage, authentication, and moderation services.</p>
          </aside>
        </div>
      </div>
    </main>
  );
}

function SideLink({ icon, label, active = false }: { icon: React.ReactNode; label: string; active?: boolean }) {
  return (
    <button type="button" className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium transition ${active ? "bg-violet-400/10 text-violet-100" : "text-slate-400 hover:bg-white/5 hover:text-white"}`}>
      <span className="h-5 w-5">{icon}</span>{label}
    </button>
  );
}

function ChannelLink({ name, count, active = false }: { name: string; count?: string; active?: boolean }) {
  return (
    <button type="button" className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm transition ${active ? "text-white" : "text-slate-500 hover:bg-white/5 hover:text-slate-200"}`}>
      <span className="flex items-center gap-2"><HashtagIcon className="h-4 w-4" />{name}</span>
      {count && <span className="text-[10px] text-slate-500">{count}</span>}
    </button>
  );
}
