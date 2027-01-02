// Extra options every worktime query factory accepts: `background` keeps a
// prefetch or poll out of the loading bar, the others override the defaults.
export default interface QueryOptions {
  background?: boolean
  staleTime?: number
  refetchInterval?: number | false
}
