import { useState, useEffect } from "react"

/**
 * useMediaQuery - A custom hook to check if the screen width matches a given min-width.
 * @param minWidth - The minimum width (in px) for the query to be true.
 * @returns boolean - true if the viewport width is >= minWidth, false otherwise.
 */
export function useMediaQuery(minWidth: number): boolean {
  const query = `(min-width: ${minWidth}px)`
  const [matches, setMatches] = useState<boolean>(() =>
    typeof window !== "undefined" ? window.matchMedia(query).matches : false
  )

  useEffect(() => {
    if (typeof window === "undefined") return

    const mediaQueryList = window.matchMedia(query)

    const handleChange = (event: MediaQueryListEvent) => {
      setMatches(event.matches)
    }

    // Initial check
    setMatches(mediaQueryList.matches)

    // Add listener
    mediaQueryList.addEventListener("change", handleChange)

    return () => {
      mediaQueryList.removeEventListener("change", handleChange)
    }
  }, [query])

  return matches
}
