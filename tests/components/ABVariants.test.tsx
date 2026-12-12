import { fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { ManualMatchEditor } from '../../src/components/dashboard/ManualMatchEditor'
import { MatchHistoryPanel } from '../../src/components/dashboard/MatchHistoryPanel'
import { getManualHistoryExperiment, trackManualHistoryExperiment } from '../../src/pages/dashboard/manualHistoryExperiment'
import itemService from '../../src/services/itemService'
import * as draftStorage from '../../src/services/matchDraftStorage'

afterEach(() => {
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

describe('Manual and History experiment', () => {
  afterEach(() => {
    window.history.replaceState(null, '', '/')
    window.localStorage.removeItem('manual_history_v1')
  })

  it('keeps the assigned variant when a preview link is used', () => {
    const random = vi.spyOn(Math, 'random').mockReturnValue(0.1)
    expect(getManualHistoryExperiment()).toEqual({ variant: 'a', enrolled: true })

    random.mockReturnValue(0.9)
    window.history.replaceState(null, '', '/?variant=b')
    expect(getManualHistoryExperiment()).toEqual({ variant: 'b', enrolled: false })

    window.history.replaceState(null, '', '/?mode=manual')
    expect(getManualHistoryExperiment()).toEqual({ variant: 'a', enrolled: true })
  })

  it('tags a tracked event with its assigned variant and skips events without an assignment', () => {
    const clarity = vi.fn()
    vi.stubGlobal('clarity', clarity)

    trackManualHistoryExperiment(undefined, 'manual_editor_viewed')
    expect(clarity).not.toHaveBeenCalled()

    trackManualHistoryExperiment('b', 'manual_editor_viewed')
    expect(clarity.mock.calls).toEqual([
      ['set', 'manual_history_v1', 'b'],
      ['event', 'manual_editor_viewed'],
    ])
  })
})

describe('Manual A/B', () => {
  it('restores saved slot numbers and uses the selected or first free slot', async () => {
    const item = { itemId: '3157', itemName: 'Hourglass' }
    vi.stubGlobal('fetch', vi.fn()
      .mockResolvedValueOnce({ ok: true, json: async () => ['26.1'] })
      .mockResolvedValueOnce({ ok: true, json: async () => ({ data: { Jinx: { name: 'Jinx' } } }) }))
    vi.spyOn(itemService, 'fetchItems').mockResolvedValue([item])
    vi.spyOn(draftStorage, 'loadPlayedMatchDraft').mockResolvedValue(draftStorage.createStoredDraft({
      source: 'manual', gameMode: 'Ranked', durationSeconds: 0, winnerTeamId: 'blue',
      teams: [{ teamId: 'blue', name: 'Blue Team', won: true, players: [
        { summonerName: 'Player 1', championName: 'Ahri', items: [{ ...item, slot: 2 }] },
      ] }],
    }, 'manual-match-editor'))
    vi.spyOn(draftStorage, 'savePlayedMatchDraft').mockResolvedValue(undefined)

    const onViewed = vi.fn()
    const { rerender } = render(<ManualMatchEditor variant="a" onViewed={onViewed} />)
    expect(onViewed).not.toHaveBeenCalled()
    expect(await screen.findByRole('button', { name: 'Remove Hourglass from slot 3 for Ahri' })).toBeVisible()
    expect(onViewed).toHaveBeenCalledTimes(1)
    fireEvent.click(screen.getByRole('button', { name: 'Add item for Ahri to slot 4' }))
    expect(screen.getByRole('heading', { name: /Add item for Ahri.*Slot 4/ })).toBeVisible()
    fireEvent.click(screen.getByRole('button', { name: /Hourglass.*3157/ }))
    expect(screen.getByRole('button', { name: 'Remove Hourglass from slot 4 for Ahri' })).toBeVisible()

    rerender(<ManualMatchEditor variant="b" />)
    const addItem = screen.getByRole('button', { name: 'Add item for Ahri' })
    expect(addItem).toHaveTextContent('Slot 1')
    fireEvent.click(addItem)
    expect(screen.getByRole('heading', { name: /Add item for Ahri.*Slot 1/ })).toBeVisible()
    fireEvent.click(screen.getByRole('button', { name: /Hourglass.*3157/ }))
    expect(addItem).toHaveTextContent('Slot 2')

    const chooseChampion = screen.getByRole('button', { name: 'Change champion for Player 1', exact: true })
    expect(chooseChampion).toHaveTextContent('Change champion')
    fireEvent.click(chooseChampion)
    expect(screen.getByRole('textbox', { name: 'Search champion by name' })).toHaveFocus()
    fireEvent.click(screen.getByRole('button', { name: 'Jinx', exact: true }))
    expect(screen.getByRole('textbox', { name: 'Champion name' })).toHaveValue('Jinx')
  })
})

describe('History A/B', () => {
  it('shows a selected match in a separate panel in A and expands results inline in B', () => {
    const match = {
      id: 1, result: 'Win' as const, queue: 'Ranked', duration: '21:51',
      champion: 'Ahri', kda: '4 / 1 / 8', role: 'Mid',
      teamBuilds: [{ teamId: '100', teamName: 'Blue', won: true, players: [] }],
    }
    const entries = [match, { ...match, id: 2, result: 'Loss' as const, champion: 'Zed' }]
    const { container, rerender } = render(<MatchHistoryPanel entries={entries} />)
    expect(screen.queryByRole('group', { name: 'Filter by match result' })).not.toBeInTheDocument()

    rerender(<MatchHistoryPanel entries={entries} variant="a" />)
    const selected = screen.getByRole('region', { name: 'Match details' })
    expect(within(selected).getByRole('heading')).toHaveTextContent('Ahri')
    fireEvent.click(screen.getByRole('button', { name: /Zed Loss/ }))
    expect(within(selected).getByRole('heading')).toHaveTextContent('Zed')
    expect(screen.getAllByText('Champion Builds')).toHaveLength(1)
    fireEvent.click(screen.getByRole('button', { name: /Wins/ }))
    expect(screen.queryByRole('button', { name: /Zed Loss/ })).not.toBeInTheDocument()
    expect(within(selected).getByRole('heading')).toHaveTextContent('Ahri')

    rerender(<MatchHistoryPanel entries={entries} variant="b" />)
    const details = container.querySelectorAll('details')
    expect(details).toHaveLength(2)
    expect(container.querySelectorAll('details[open]')).toHaveLength(0)
    expect(details[0]).toHaveAttribute('name', 'recent-matches')
    expect(details[1].querySelector('summary')).toHaveTextContent('KDA 4 / 1 / 8')
  })
})
