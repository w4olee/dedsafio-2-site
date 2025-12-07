import React from 'react';

// Dedsafio 2 - Single-file React landing page (Tailwind + shadcn/ui + framer-motion)
// Usage: paste into a React app that supports Tailwind and has shadcn/ui available.
// Default export is the page component.

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';

const features = [
  {
    title: 'Dynamic challenges',
    desc: 'Daily rotating challenges that change the rules, map modifiers and more.'
  },
  { title: 'Life system + penalties', desc: 'Permadeath-lite: lose lives, face penalties, or get eliminated.' },
  { title: 'Special events', desc: 'Boss days, gulags, treasure hunts and live community events.' },
  { title: 'Creator interaction', desc: 'Cross-stream mechanics that encourage collaboration and rivalries.' },
  { title: 'Stable server & staff', desc: 'Managed server with anti-grief, backups and active moderation.' }
];

export default function DedsadioLanding() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-900 via-zinc-950 to-black text-slate-100">
      <header className="max-w-6xl mx-auto px-6 py-8 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-gradient-to-br from-red-600 to-rose-500 rounded-md flex items-center justify-center font-extrabold text-lg">
            D2
          </div>
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight">Dedsadio 2</h1>
            <p className="text-sm text-slate-400">Survival · Challenges · Creators</p>
          </div>
        </div>
        <nav className="flex items-center gap-3">
          <a href="#features" className="text-sm hover:underline">Features</a>
          <a href="#trailers" className="text-sm hover:underline">Trailers</a>
          <a href="#signup" className="text-sm hover:underline">Sign Up</a>
          <Button>Apply</Button>
        </nav>
      </header>

      <main className="max-w-6xl mx-auto px-6">
        <section className="grid md:grid-cols-2 gap-8 items-center py-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Badge className="mb-4">Official Invitation</Badge>
            <h2 className="text-4xl md:text-5xl font-extrabold leading-tight">Dedsadio 2 — Join the ultimate survival challenge</h2>
            <p className="mt-4 text-slate-300 max-w-xl">We’re launching Dedsadio 2: a creator-forward survival + challenge project with structured rules, daily events, and high-stakes gameplay. Apply to participate, get access to private trailers, and stream with an epic group of creators.</p>

            <div className="mt-6 flex gap-3">
              <Button onClick={() => window.location.hash = '#signup'}>Apply Now</Button>
              <Button variant="outline" onClick={() => window.location.hash = '#trailers'}>Watch Trailers</Button>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 text-sm text-slate-400">
              <div>
                <strong>Start date:</strong>
                <div>To be announced</div>
              </div>
              <div>
                <strong>Format:</strong>
                <div>Survival · Permadeath mechanics · Events</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="flex justify-center"
          >
            <div className="w-full max-w-md rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-br from-neutral-900 to-neutral-800 p-6">
              {/* Placeholder poster — replace with your generated image */}
              <img src="/dedsadio-poster.png" alt="Dedsadio 2 Poster" className="w-full rounded-lg shadow" />
              <div className="mt-4">
                <h3 className="text-lg font-bold">Official Invitation Poster</h3>
                <p className="text-sm text-slate-400">Use this image on socials to invite creators — replace it with your high-res poster.</p>
              </div>
            </div>
          </motion.div>
        </section>

        <section id="features" className="py-8">
          <h3 className="text-2xl font-bold">Event Features</h3>
          <div className="mt-6 grid md:grid-cols-3 gap-6">
            {features.map((f) => (
              <Card key={f.title} className="p-4 bg-zinc-900/60">
                <CardContent>
                  <h4 className="font-semibold">{f.title}</h4>
                  <p className="text-sm text-slate-400 mt-2">{f.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section id="trailers" className="py-8">
          <h3 className="text-2xl font-bold">Trailers & Media</h3>
          <p className="text-slate-400 mt-2">Access the private YouTube playlist and watch every trailer we’re uploading.</p>

          <div className="mt-6">
            <Tabs defaultValue="playlist">
              <TabsList>
                <TabsTrigger value="playlist">Playlist</TabsTrigger>
                <TabsTrigger value="clips">Clips</TabsTrigger>
              </TabsList>

              <TabsContent value="playlist" className="mt-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <iframe className="w-full h-56 rounded-md" src="https://www.youtube.com/embed?listType=playlist&list=YOUR_PLAYLIST_ID" title="Dedsadio 2 Playlist" frameBorder="0" allowFullScreen />
                  <div className="p-4 bg-zinc-900/50 rounded-md">
                    <h5 className="font-semibold">Private Trailer Playlist</h5>
                    <p className="text-sm text-slate-400 mt-2">Send your channel to get access — we’re uploading trailers now.</p>
                    <div className="mt-4"><Button onClick={() => window.location.hash = '#signup'}>Request Access</Button></div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="clips" className="mt-4">
                <div className="grid md:grid-cols-3 gap-4">
                  {[1,2,3].map(i => (
                    <div key={i} className="bg-zinc-900/40 p-3 rounded">
                      <div className="aspect-video bg-black rounded mb-3 flex items-center justify-center">Clip #{i}</div>
                      <div className="text-sm text-slate-400">Short clip or highlight — replace with real embeds.</div>
                    </div>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </section>

        <section id="signup" className="py-8">
          <h3 className="text-2xl font-bold">Apply to Participate</h3>
          <p className="text-slate-400 mt-2 max-w-2xl">If you’re a creator and want to join Dedsadio 2, fill out the application form and include your channel links. We’ll review creators and grant private playlist access to selected participants.</p>

          <div className="mt-6 grid md:grid-cols-2 gap-6">
            <div className="p-6 bg-zinc-900/50 rounded">
              <form onSubmit={(e) => { e.preventDefault(); alert('Application sent — replace with real submission logic.'); }}>
                <label className="block text-sm text-slate-300">Channel / Creator Name</label>
                <input required className="mt-2 w-full bg-transparent border border-zinc-700 rounded p-2 text-slate-100" placeholder="Your YouTube/Twitch/Discord" />

                <label className="block text-sm text-slate-300 mt-4">Email</label>
                <input type="email" required className="mt-2 w-full bg-transparent border border-zinc-700 rounded p-2 text-slate-100" placeholder="you@example.com" />

                <label className="block text-sm text-slate-300 mt-4">Why should we invite you?</label>
                <textarea required className="mt-2 w-full bg-transparent border border-zinc-700 rounded p-2 text-slate-100" rows={4} placeholder="Short pitch..." />

                <div className="mt-4 flex gap-3">
                  <Button type="submit">Submit Application</Button>
                  <Button variant="outline" onClick={() => { navigator.clipboard.writeText('dedsadio@team.gg'); alert('Contact copied'); }}>Contact Us</Button>
                </div>
              </form>
            </div>

            <div className="p-6 bg-zinc-900/40 rounded">
              <h4 className="font-semibold">What we need</h4>
              <ul className="mt-3 text-sm text-slate-300 list-disc list-inside space-y-2">
                <li>Channel link(s) (YouTube/Twitch)</li>
                <li>Primary language</li>
                <li>Average viewers / subscribers (optional)</li>
                <li>Availability window</li>
              </ul>

              <div className="mt-6">
                <h5 className="font-semibold">Staff & Support</h5>
                <p className="text-sm text-slate-400 mt-2">We provide server hosting, staff moderation, and media assets for creators who are selected.</p>
              </div>
            </div>
          </div>
        </section>

        <footer className="py-12 border-t border-zinc-800 mt-12">
          <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
            <div>
              <h4 className="font-bold">Dedsadio 2</h4>
              <p className="text-sm text-slate-400">© Dedsadio 2 — All rights reserved.</p>
            </div>
            <div className="flex gap-4 items-center">
              <a className="text-sm text-slate-300 hover:underline" href="#">Twitter</a>
              <a className="text-sm text-slate-300 hover:underline" href="#">YouTube</a>
              <a className="text-sm text-slate-300 hover:underline" href="#">Discord</a>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
