import client from './client'
import type { MessageResponse } from './types'

export async function getMessage(): Promise<MessageResponse> {
  const { data } = await client.get<MessageResponse>('/message')
  return data
}
