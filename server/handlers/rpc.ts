import { onError } from '@orpc/server'
import { RPCHandler } from '@orpc/server/fetch'
import router from '../router'

const rpc = new RPCHandler(router, {
  interceptors: [
    onError((error) => {
      console.error(error)
    })
  ]
})

export default rpc
