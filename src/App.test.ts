import { describe, expect, it } from 'vitest'
import { projects } from './data'

describe('portfolio projects', () => {
  it('contains five correctly embedded video projects', () => {
    expect(projects).toHaveLength(5)
    expect(projects.filter((project) => project.featured)).toHaveLength(1)
    expect(projects.every((project) => project.driveId.length > 10)).toBe(true)
  })
})
