// SPDX-License-Identifier: MIT
import { craft } from './workshop.js'
import { createTrack, levelAt } from '../../packages/skymp-progression/index.js'

// This is a separate profession. Its standing comes from the server's own records.
const supervisingTrack = createTrack([0, 12, 31])

export function workAtStation(state, request, context) {
  if (context?.role !== 'paper-guide' || context.station !== 'club-table'
      || context.inReach !== true) {
    throw new RangeError('STATION_DENIED')
  }
  if (levelAt(supervisingTrack, context.supervisingXp) < 2) {
    throw new RangeError('TRAINING_REQUIRED')
  }
  return craft(state, request)
}
