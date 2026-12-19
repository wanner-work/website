import { useState } from 'react'

const key = 'worktime:last-project'

// The project picked last, remembered in this browser.
export default function useLastProject() {
  const [projectId, setProjectId] = useState(
    () => window.localStorage.getItem(key) ?? ''
  )

  const remember = (id: string) => {
    window.localStorage.setItem(key, id)
    setProjectId(id)
  }

  return [projectId, remember] as const
}
