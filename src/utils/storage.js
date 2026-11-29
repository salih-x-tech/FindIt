const ITEMS_KEY = 'findit_items'
const CLAIMS_KEY = 'findit_claims'

// Safely read data from LocalStorage
function readStorage(key) {
  try {
    const data = localStorage.getItem(key)
    return data ? JSON.parse(data) : []
  } catch {
    return []
  }
}

// Save data to LocalStorage
function writeStorage(key, data) {
  localStorage.setItem(key, JSON.stringify(data))
}

// Items
export function getItems() {
  return readStorage(ITEMS_KEY)
}

export function addItem(item) {
  const items = getItems()

  const newItem = {
    ...item,
    id: crypto.randomUUID(),
    status: 'active',
    createdAt: new Date().toISOString(),
  }

  writeStorage(ITEMS_KEY, [...items, newItem])

  return newItem
}

export function updateItemStatus(id, status) {
  const items = getItems()

  const updatedItems = items.map((item) =>
    item.id === id ? { ...item, status } : item,
  )

  writeStorage(ITEMS_KEY, updatedItems)
}

// Claims
export function getClaims() {
  return readStorage(CLAIMS_KEY)
}


export function addClaim(claim) {
  const claims = getClaims()
  const items = getItems()

  const item = items.find((item) => item.id === claim.itemId)

  if (!item || item.type !== 'found' || item.status === 'returned') {
    return null
  }

  const existingActiveClaim = claims.some(
    (existingClaim) =>
      existingClaim.itemId === claim.itemId &&
      ['pending', 'accepted'].includes(existingClaim.status),
  )

  if (existingActiveClaim) {
    return null
  }

  const newClaim = {
    ...claim,
    id: crypto.randomUUID(),
    status: 'pending',
    createdAt: new Date().toISOString(),
  }

  writeStorage(CLAIMS_KEY, [...claims, newClaim])

  return newClaim
}



export function updateClaimStatus(id, status) {
  const claims = getClaims()

  const allowedStatuses = ['accepted', 'rejected']

  const claim = claims.find((claim) => claim.id === id)

  if (!claim || claim.status !== 'pending') {
    return false
  }

  if (!allowedStatuses.includes(status)) {
    return false
  }

  const updatedClaims = claims.map((existingClaim) =>
    existingClaim.id === id
      ? { ...existingClaim, status }
      : existingClaim,
  )

  writeStorage(CLAIMS_KEY, updatedClaims)

  return true
}


// Find possible matches between lost and found items

export function findMatches(items) {
  const lostItems = items.filter(
    (item) => item.type === 'lost' && item.status === 'active',
  )

  const foundItems = items.filter(
    (item) => item.type === 'found' && item.status === 'active',
  )

  const normalize = (value) =>
    (value || '').trim().toLowerCase()

  const getKeywords = (description) =>
    normalize(description)
      .split(/\W+/)
      .filter((word) => word.length > 2)

  const matches = []

  lostItems.forEach((lostItem) => {
    foundItems.forEach((foundItem) => {
      let score = 0
      const reasons = []

      if (
        normalize(lostItem.category) &&
        normalize(lostItem.category) === normalize(foundItem.category)
      ) {
        score += 30
        reasons.push(`Same category: ${lostItem.category}`)
      }

      if (
        normalize(lostItem.color) &&
        normalize(lostItem.color) === normalize(foundItem.color)
      ) {
        score += 25
        reasons.push(`Same color: ${lostItem.color}`)
      }

      if (
        normalize(lostItem.location) &&
        normalize(lostItem.location) === normalize(foundItem.location)
      ) {
        score += 25
        reasons.push(`Same location: ${lostItem.location}`)
      }

      const lostKeywords = new Set(getKeywords(lostItem.description))
      const foundKeywords = new Set(getKeywords(foundItem.description))

      const sharedKeywords = [...lostKeywords].filter((word) =>
        foundKeywords.has(word),
      )

      const allKeywords = new Set([
        ...lostKeywords,
        ...foundKeywords,
      ])

      if (allKeywords.size > 0 && sharedKeywords.length > 0) {
        const keywordScore = Math.round(
          (sharedKeywords.length / allKeywords.size) * 20,
        )

        score += keywordScore
        reasons.push(
          `Shared description keywords: ${sharedKeywords.join(', ')}`,
        )
      }

      if (score > 0) {
        matches.push({
          lostItem,
          foundItem,
          score,
          reasons,
        })
      }
    })
  })

  return matches.sort((a, b) => b.score - a.score)
}
