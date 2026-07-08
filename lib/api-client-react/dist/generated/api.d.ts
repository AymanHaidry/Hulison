import type { QueryKey, UseQueryOptions, UseQueryResult } from '@tanstack/react-query';
import type { Artist, CurrentPainting, HealthStatus, ListPaintingsParams, MuseumStats, Painting, PaintingList } from './api.schemas';
import { customFetch } from '../custom-fetch';
import type { ErrorType } from '../custom-fetch';
type AwaitedInput<T> = PromiseLike<T> | T;
type Awaited<O> = O extends AwaitedInput<infer T> ? T : never;
type SecondParameter<T extends (...args: never) => unknown> = Parameters<T>[1];
export declare const getHealthCheckUrl: () => string;
/**
 * Returns server health status
 * @summary Health check
 */
export declare const healthCheck: (options?: RequestInit) => Promise<HealthStatus>;
export declare const getHealthCheckQueryKey: () => readonly ["/api/healthz"];
export declare const getHealthCheckQueryOptions: <TData = Awaited<ReturnType<typeof healthCheck>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof healthCheck>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof healthCheck>>, TError, TData> & {
    queryKey: QueryKey;
};
export type HealthCheckQueryResult = NonNullable<Awaited<ReturnType<typeof healthCheck>>>;
export type HealthCheckQueryError = ErrorType<unknown>;
/**
 * @summary Health check
 */
export declare function useHealthCheck<TData = Awaited<ReturnType<typeof healthCheck>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof healthCheck>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getGetArtistUrl: () => string;
/**
 * Returns the permanent identity of the museum's resident artist
 * @summary Get resident artist identity
 */
export declare const getArtist: (options?: RequestInit) => Promise<Artist>;
export declare const getGetArtistQueryKey: () => readonly ["/api/artist"];
export declare const getGetArtistQueryOptions: <TData = Awaited<ReturnType<typeof getArtist>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getArtist>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getArtist>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetArtistQueryResult = NonNullable<Awaited<ReturnType<typeof getArtist>>>;
export type GetArtistQueryError = ErrorType<unknown>;
/**
 * @summary Get resident artist identity
 */
export declare function useGetArtist<TData = Awaited<ReturnType<typeof getArtist>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getArtist>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getGetCurrentPaintingUrl: () => string;
/**
 * Returns the current painting in progress with all strokes so far (for late joiners)
 * @summary Get current painting state
 */
export declare const getCurrentPainting: (options?: RequestInit) => Promise<CurrentPainting>;
export declare const getGetCurrentPaintingQueryKey: () => readonly ["/api/paintings/current"];
export declare const getGetCurrentPaintingQueryOptions: <TData = Awaited<ReturnType<typeof getCurrentPainting>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getCurrentPainting>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getCurrentPainting>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetCurrentPaintingQueryResult = NonNullable<Awaited<ReturnType<typeof getCurrentPainting>>>;
export type GetCurrentPaintingQueryError = ErrorType<unknown>;
/**
 * @summary Get current painting state
 */
export declare function useGetCurrentPainting<TData = Awaited<ReturnType<typeof getCurrentPainting>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getCurrentPainting>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getListPaintingsUrl: (params?: ListPaintingsParams) => string;
/**
 * Returns paginated list of completed paintings
 * @summary List archived paintings
 */
export declare const listPaintings: (params?: ListPaintingsParams, options?: RequestInit) => Promise<PaintingList>;
export declare const getListPaintingsQueryKey: (params?: ListPaintingsParams) => readonly ["/api/paintings", ...ListPaintingsParams[]];
export declare const getListPaintingsQueryOptions: <TData = Awaited<ReturnType<typeof listPaintings>>, TError = ErrorType<unknown>>(params?: ListPaintingsParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listPaintings>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listPaintings>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListPaintingsQueryResult = NonNullable<Awaited<ReturnType<typeof listPaintings>>>;
export type ListPaintingsQueryError = ErrorType<unknown>;
/**
 * @summary List archived paintings
 */
export declare function useListPaintings<TData = Awaited<ReturnType<typeof listPaintings>>, TError = ErrorType<unknown>>(params?: ListPaintingsParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listPaintings>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getGetPaintingUrl: (id: number) => string;
/**
 * @summary Get a single archived painting
 */
export declare const getPainting: (id: number, options?: RequestInit) => Promise<Painting>;
export declare const getGetPaintingQueryKey: (id: number) => readonly [`/api/paintings/${number}`];
export declare const getGetPaintingQueryOptions: <TData = Awaited<ReturnType<typeof getPainting>>, TError = ErrorType<void>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getPainting>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getPainting>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetPaintingQueryResult = NonNullable<Awaited<ReturnType<typeof getPainting>>>;
export type GetPaintingQueryError = ErrorType<void>;
/**
 * @summary Get a single archived painting
 */
export declare function useGetPainting<TData = Awaited<ReturnType<typeof getPainting>>, TError = ErrorType<void>>(id: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getPainting>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getGetStatsUrl: () => string;
/**
 * Total paintings, runtime, current mood, active viewers
 * @summary Get museum statistics
 */
export declare const getStats: (options?: RequestInit) => Promise<MuseumStats>;
export declare const getGetStatsQueryKey: () => readonly ["/api/stats"];
export declare const getGetStatsQueryOptions: <TData = Awaited<ReturnType<typeof getStats>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getStats>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getStats>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetStatsQueryResult = NonNullable<Awaited<ReturnType<typeof getStats>>>;
export type GetStatsQueryError = ErrorType<unknown>;
/**
 * @summary Get museum statistics
 */
export declare function useGetStats<TData = Awaited<ReturnType<typeof getStats>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getStats>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export {};
//# sourceMappingURL=api.d.ts.map