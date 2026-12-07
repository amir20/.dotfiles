import type { Register } from 'claude-code'

const PR_CREATE = /\bgh\s+pr\s+create\b/
const PR_URL = /https:\/\/github\.com\/[^/\s]+\/[^/\s]+\/pull\/\d+/g

export const watchPrompt = (url: string) =>
  `A PR was just opened: ${url}. Start a /loop (self-paced, no interval) that checks this PR ` +
  `for new review comments and CI failures, addresses each one (fix, push, reply on the thread), ` +
  `and stops once the PR is merged or closed. Tell the user the loop is running.`

export const register: Register = on => {
  on('tool.call', { tool: 'Bash' }, async ($, e, next) => {
    const ran = await next(e)
    if (!PR_CREATE.test(e.command) || ran.deny !== undefined || ran.isError) return ran

    const out = `${ran.result.stdout}\n${ran.result.stderr}`
    const url = out.match(PR_URL)?.at(-1)
    if (!url) return ran

    return { ...ran, context: [...(ran.context ?? []), watchPrompt(url)] }
  }).catch(($, e, next) => next(e))
}
