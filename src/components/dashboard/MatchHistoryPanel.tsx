import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { SkeletonCard } from './SkeletonCard'

export function MatchHistoryPanel({
  entries,
  isLoading = false,
  variant,
}: {
  entries: ReadonlyArray<{
    id: number
    result: 'Win' | 'Loss'
    queue: string
    mode?: string
    duration: string
    champion: string
    kda: string
    role: string
    level?: number
    player?: string
    matchId?: string
    playedAt?: string
    team?: string
    teamBuilds?: Array<{
      teamId: string
      teamName: string
      won: boolean
      players: Array<{
        champion: string
        championImage?: string
        player: string
        items: Array<{
          name: string
          image?: string
        }>
      }>
    }>
  }>
  isLoading?: boolean
  variant?: string | null
}) {
  const compact = variant === 'b'
  const [resultFilter, setResultFilter] = useState<'All' | 'Win' | 'Loss'>('All')
  const [selectedMatchId, setSelectedMatchId] = useState<number>()
  const visibleEntries = variant === 'a' && resultFilter !== 'All'
    ? entries.filter((entry) => entry.result === resultFilter)
    : entries
  const selectedMatch = variant === 'a'
    ? visibleEntries.find((entry) => entry.id === selectedMatchId) ?? visibleEntries[0]
    : undefined
  const displayedEntries = selectedMatch ? [selectedMatch] : visibleEntries

  if (isLoading) {
    return (
      <section className="rounded-[30px] border border-white/10 bg-slate-950/75 p-5 shadow-[0_20px_70px_rgba(8,15,35,0.35)]">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-cyan-300/80">
              Match history
            </p>
            <h3 className="mt-1 text-xl font-semibold text-white">
              Recent results
            </h3>
          </div>
          <div className="rounded-full bg-white/[0.06] px-3 py-1 text-xs text-slate-300">
            Loading...
          </div>
        </div>

        <div className="mt-5 space-y-3">
          {Array.from({ length: 4 }).map((_, index) => (
            <SkeletonCard key={index} className="h-28 rounded-[22px]" />
          ))}
        </div>
      </section>
    )
  }

  return (
    <section className="@container rounded-[30px] border border-white/10 bg-slate-950/75 p-5 shadow-[0_20px_70px_rgba(8,15,35,0.35)]">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-cyan-300/80">
            Match history
          </p>
          <h3 className="mt-1 text-xl font-semibold text-white">
            Recent results
          </h3>
        </div>
        <div className="rounded-full bg-white/[0.06] px-3 py-1 text-xs text-slate-300">
          {entries.length} matches
        </div>
      </div>

      {variant === 'a' && entries.length > 0 && (
        <div role="group" aria-label="Filter by match result" className="mt-4 flex flex-wrap gap-2">
          {(['All', 'Win', 'Loss'] as const).map((result) => {
            const count = result === 'All' ? entries.length : entries.filter((entry) => entry.result === result).length
            return (
              <button
                key={result}
                type="button"
                aria-pressed={resultFilter === result}
                onClick={() => {
                  setResultFilter(result)
                  setSelectedMatchId(undefined)
                }}
                className="rounded-full border border-white/15 px-3 py-1.5 text-sm text-slate-200 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-cyan-300 aria-pressed:border-cyan-300 aria-pressed:bg-cyan-400/15 aria-pressed:text-cyan-100"
              >
                {result === 'All' ? 'All matches' : result === 'Win' ? 'Wins' : 'Losses'} · {count}
              </button>
            )
          })}
        </div>
      )}
      {visibleEntries.length === 0 ? (
        <div className="mt-5 rounded-[22px] border border-dashed border-white/10 bg-white/[0.03] px-4 py-10 text-center text-sm text-slate-400">
          {entries.length === 0 ? 'No match history yet.' : 'No matches for this result.'}
        </div>
      ) : (
        <div className={selectedMatch
          ? 'mt-5 grid items-start gap-4 @2xl:grid-cols-[minmax(12rem,1fr)_minmax(0,2fr)]'
          : 'mt-5'}>
          {selectedMatch && (
            <section aria-labelledby="match-list-heading" className="min-w-0 rounded-2xl border border-white/10 bg-white/[0.03] p-2.5">
              <h4 id="match-list-heading" className="px-2 pb-2 text-sm font-semibold text-slate-200">Matches</h4>
              <ul className="max-h-60 space-y-1 overflow-y-auto p-0.5 @2xl:max-h-[32rem]">
                {visibleEntries.map((entry) => (
                  <li key={entry.id}>
                    <button
                      type="button"
                      aria-controls="selected-match-details"
                      aria-pressed={entry.id === selectedMatch.id}
                      onClick={() => setSelectedMatchId(entry.id)}
                      className="grid w-full gap-1 rounded-xl border border-transparent px-3 py-2 text-left hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-cyan-300 aria-pressed:border-cyan-300/50 aria-pressed:bg-cyan-400/10"
                    >
                      <span className="flex items-center justify-between gap-2">
                        <span className="min-w-0 break-words text-sm font-semibold text-white">{entry.champion}</span>
                        <span className={`text-xs font-semibold ${entry.result === 'Win' ? 'text-emerald-300' : 'text-rose-300'}`}>
                          {entry.result}
                        </span>
                      </span>
                      <span className="text-xs text-slate-400">{entry.playedAt || entry.duration}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          )}
          <div
            id={selectedMatch ? 'selected-match-details' : undefined}
            role={selectedMatch ? 'region' : undefined}
            aria-label={selectedMatch ? 'Match details' : undefined}
            className="min-w-0 space-y-3"
          >
            {selectedMatch && (
              <h4 className="px-2 text-sm font-semibold text-slate-200" aria-live="polite">
                Match details · {selectedMatch.champion} · {selectedMatch.result}
              </h4>
            )}
            {displayedEntries.map((entry) => {
              const resultColor = entry.result === 'Win'
                ? 'bg-emerald-400/15 text-emerald-200'
                : 'bg-rose-500/15 text-rose-200'
              const card = (
                <div
                  key={entry.id}
                  className={compact
                    ? 'flex flex-col gap-2 border-t border-white/10 px-4 py-3'
                    : 'flex flex-col gap-2 rounded-[22px] border border-white/10 bg-white/[0.04] px-4 py-3'}
                >
                  {!compact && (
                    <>
                      <div
                        className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] ${resultColor}`}
                      >
                        {entry.result}
                      </div>
                      <div className="text-sm text-slate-200">
                        {entry.queue}{entry.mode ? ` • ${entry.mode}` : ''}
                      </div>
                      <div className="text-sm text-slate-400">
                        {entry.duration}{entry.playedAt ? ` • ${entry.playedAt}` : ''}
                      </div>
                      <div className="flex flex-wrap items-center gap-3">
                        <div className="text-sm font-semibold text-white">
                          {entry.champion}
                        </div>
                        <div className="rounded-full bg-white/[0.06] px-3 py-1 text-xs text-slate-300">
                          {entry.role}{typeof entry.level === 'number' ? ` • Lv ${entry.level}` : ''}
                        </div>
                        <div className="text-sm text-slate-300">KDA {entry.kda}</div>
                      </div>
                    </>
                  )}
                  {entry.player || entry.team ? (
                    <div className="text-xs text-slate-400">
                      {entry.player ?? 'Unknown player'}{entry.team ? ` • ${entry.team}` : ''}
                    </div>
                  ) : null}
                  {entry.matchId ? <div className="text-xs text-slate-500">Match ID: {entry.matchId}</div> : null}
                  {entry.teamBuilds?.length ? (
                    <div className="mt-1 rounded-xl border border-white/10 bg-slate-950/55 p-3">
                      <div className="mb-2 text-[11px] uppercase tracking-[0.16em] text-slate-400">
                        Champion Builds
                      </div>
                      <div className="grid gap-3 md:grid-cols-2">
                        {[...entry.teamBuilds]
                          .sort((a, b) => a.teamId.localeCompare(b.teamId))
                          .map((team) => (
                            <div
                              key={`${entry.id}-${team.teamId}`}
                              className={`rounded-lg border p-2 ${
                                team.teamId === '200'
                                  ? 'border-rose-400/20 bg-rose-500/5'
                                  : 'border-cyan-400/20 bg-cyan-500/5'
                              }`}
                            >
                              <div className="mb-2 text-xs font-semibold text-white">
                                {team.teamName} {team.won ? '(Win)' : '(Loss)'}
                              </div>
                              <div className="space-y-2">
                                {team.players.map((player, idx) => (
                                  <div key={`${team.teamId}-${player.player}-${idx}`} className="rounded-md border border-white/10 bg-slate-900/50 p-2">
                                    <div className="mb-1 flex items-center gap-2 text-xs text-slate-200">
                                      {player.championImage ? (
                                        <img
                                          src={player.championImage}
                                          alt={player.champion}
                                          className="h-6 w-6 rounded object-cover"
                                        />
                                      ) : (
                                        <div className="flex h-6 w-6 items-center justify-center rounded bg-white/10 text-[10px]">
                                          {player.champion.slice(0, 2).toUpperCase()}
                                        </div>
                                      )}
                                      <span className="font-semibold text-white">{player.champion}</span>
                                      <span className="text-slate-400">• {player.player}</span>
                                    </div>
                                    <div className="flex flex-wrap gap-1">
                                      {player.items.length ? (
                                        player.items.map((item, itemIdx) => (
                                          <div
                                            key={`${team.teamId}-${player.player}-${item.name}-${itemIdx}`}
                                            className="inline-flex items-center gap-1 rounded border border-white/10 bg-white/5 px-1.5 py-1 text-[11px] text-slate-200"
                                          >
                                            {item.image ? (
                                              <img src={item.image} alt={item.name} className="h-4 w-4 rounded object-cover" />
                                            ) : (
                                              <span className="inline-block h-4 w-4 rounded bg-white/10" />
                                            )}
                                            <span>{item.name}</span>
                                          </div>
                                        ))
                                      ) : (
                                        <span className="text-[11px] text-slate-500">No items</span>
                                      )}
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          ))}
                      </div>
                    </div>
                  ) : null}
                </div>
              )

              return compact ? (
                <details key={entry.id} name="recent-matches" className="group rounded-2xl border border-white/10 bg-white/[0.04] open:border-cyan-400/35">
                  <summary className="grid cursor-pointer list-none grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-3 gap-y-2 rounded-2xl px-4 py-3 hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-cyan-300 md:grid-cols-[4rem_minmax(0,1fr)_auto_minmax(0,1fr)_auto] [&::-webkit-details-marker]:hidden">
                    <span className={`justify-self-start rounded-full px-2.5 py-1 text-xs font-semibold uppercase ${resultColor}`}>{entry.result}</span>
                    <span className="min-w-0">
                      <span className="block break-words font-semibold text-white">{entry.champion}</span>
                      <span className="block text-xs text-slate-400">{entry.role}{typeof entry.level === 'number' ? ` · Lv ${entry.level}` : ''}</span>
                    </span>
                    <span className="col-start-2 row-start-2 text-sm text-slate-200 tabular-nums md:col-auto md:row-auto">KDA {entry.kda}</span>
                    <span className="col-span-2 col-start-2 min-w-0 text-xs text-slate-400 md:col-span-1 md:col-start-auto">
                      <span className="block text-slate-300">{entry.queue}{entry.mode && entry.mode !== entry.queue ? ` · ${entry.mode}` : ''}</span>
                      <span className="block">{entry.duration}{entry.playedAt ? ` · ${entry.playedAt}` : ''}</span>
                    </span>
                    <span className="col-start-3 row-start-1 inline-flex items-center gap-1.5 justify-self-end text-xs text-cyan-200 md:col-start-auto md:row-start-auto">
                      <span className="group-open:hidden">Details</span>
                      <span className="hidden group-open:inline">Close</span>
                      <ChevronDown aria-hidden="true" className="size-4 group-open:rotate-180" />
                    </span>
                  </summary>
                  {card}
                </details>
              ) : card
            })}
          </div>
        </div>
      )}
    </section>
  )
}
