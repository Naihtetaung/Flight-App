export const formatDuration = (ms: number): string => {
    const totalMinutes = Math.floor(ms / 60000) // convert ms to minutes
    const hours = Math.floor(totalMinutes / 60)
    const minutes = totalMinutes % 60
    return `${hours}h ${minutes}m`
  }
  