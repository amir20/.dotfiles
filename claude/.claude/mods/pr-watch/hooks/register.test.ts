import { test, expect } from 'claude-code/testing'

const URL = 'https://github.com/amir20/dozzle/pull/5372'

const bash = (stdout: string) => () => ({ result: { stdout, stderr: '' } })
const failed = (stdout: string) => () => ({ result: stdout, isError: true as const })

test('adds the watch prompt after gh pr create prints a PR URL', async ($, on) => {
  on('tool.call', { tool: 'Bash' }, bash(`remote: ...\n${URL}\n`))
  const ran = await $.tool.call({ tool: 'Bash', command: 'gh pr create --title x --body y' })
  expect(ran.context?.join('\n') ?? '').toContain(URL)
})

test('leaves other commands alone', async ($, on) => {
  on('tool.call', { tool: 'Bash' }, bash(URL))
  const ran = await $.tool.call({ tool: 'Bash', command: 'gh pr view 5372' })
  expect(ran.context ?? []).toEqual([])
})

test('leaves a failed gh pr create alone', async ($, on) => {
  on('tool.call', { tool: 'Bash' }, failed(URL))
  const ran = await $.tool.call({ tool: 'Bash', command: 'gh pr create' })
  expect(ran.context ?? []).toEqual([])
})
