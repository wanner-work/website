import { QueryClient } from '@tanstack/react-query'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 15_000,
      refetchOnWindowFocus: true,
      retry: 1,
      networkMode: 'online'
    },
    mutations: {
      retry: 0,
      networkMode: 'online'
    }
  }
})

export default queryClient
