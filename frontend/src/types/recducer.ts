import type { TrackListAction, TrackListState } from './types';

export const trackListInitialState: TrackListState = {
    tracks: [], 
    loading: false,
    error: null,
};

export function trackListReducer(state: TrackListState, action: TrackListAction): TrackListState {
    switch (action.type) {
        case 'GET_TRACKS_REQUEST':  {
            return {
                ...state, 
                loading: true, 
                error: null
            };
        }
        case 'GET_TRACKS_SUCCESS':  {
            return {
                ...state, 
                loading: false, 
                error: null,
            };
        }
        case 'GET_TRACKS_FAILURE':  {
            return {
                ...state, 
                loading: false, 
                error: action.payload,
            };
        }

        default: 
            throw new Error(`Unhandled action type: ${(action as TrackListAction).type}`);
    }
}
